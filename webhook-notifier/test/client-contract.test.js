import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const source = readFileSync(fileURLToPath(new URL('../client.js', import.meta.url)), 'utf8')

function loadClient() {
  let plugin
  const sandbox = {
    window: {
      __ModuleLoader__: {
        load(definition) {
          plugin = definition.factory((name) => {
            if (name === 'react') {
              return {
                createElement() {},
                Fragment: 'Fragment',
                useState() {},
                useEffect() {},
                useMemo() {},
                useRef() {},
              }
            }
            throw new Error(`unexpected client require: ${name}`)
          })
        },
      },
    },
  }
  vm.runInNewContext(source, sandbox, { filename: 'client.js' })
  return plugin
}

function captureRegistration() {
  const plugin = loadClient()
  let dictionaries
  const registrations = []
  let localeNamespace
  plugin.apply({
    locale: {
      bind(namespace) {
        localeNamespace = namespace
        return key => key
      },
      register(namespace, value) {
        assert.equal(namespace, localeNamespace)
        dictionaries = value
        return () => {}
      },
    },
    slots: {
      inject(_name, callback) {
        callback()
      },
      register(options, component) {
        registrations.push({ options, component })
        return () => {}
      },
    },
    effect(callback) {
      callback()
    },
  })
  return { plugin, dictionaries, registrations }
}

test('client registers a localized sidebar entry and matching main panel', () => {
  const { plugin, dictionaries, registrations } = captureRegistration()
  assert.deepEqual(Array.from(plugin.inject), ['slots', 'locale'])
  assert.deepEqual(registrations.map(entry => entry.options.name), ['sidebar.panellist', 'main'])
  assert.equal(registrations[0].options.id, 'webhook-notifier')
  assert.equal(registrations[1].options.key, 'webhook-notifier')
  assert.equal(registrations[0].options.order, -3)
  assert.equal(registrations[0].options.locale, registrations[1].options.locale)
  assert.equal(typeof registrations[0].options.label, 'function')
  assert.equal(registrations[0].options.label(), 'panel')
  assert.equal(typeof registrations[0].component, 'function')
  assert.equal(typeof registrations[1].component, 'function')
  assert.ok(dictionaries.zh['panel'])
  assert.ok(dictionaries.en['panel'])
})

test('Chinese and English dictionaries cover every literal t() key and each other', () => {
  const { dictionaries } = captureRegistration()
  const keys = new Set([...source.matchAll(/\bt\('([^']+)'/gu)].map(match => match[1]))
  keys.delete('events.')
  keys.delete('provider.')
  for (const key of keys) {
    assert.ok(Object.hasOwn(dictionaries.zh, key), `missing Chinese key: ${key}`)
    assert.ok(Object.hasOwn(dictionaries.en, key), `missing English key: ${key}`)
  }
  assert.deepEqual(
    Object.keys(dictionaries.zh).sort(),
    Object.keys(dictionaries.en).sort(),
    'locale dictionaries must have the same key set',
  )
  for (const key of ['events.completed', 'events.approval', 'events.question', 'events.planReview',
    'events.completedDesc', 'events.approvalDesc', 'events.questionDesc', 'events.planReviewDesc']) {
    assert.ok(Object.hasOwn(dictionaries.zh, key), `missing dynamic Chinese key: ${key}`)
    assert.ok(Object.hasOwn(dictionaries.en, key), `missing dynamic English key: ${key}`)
  }
})

test('client is self-contained and relies only on host theme variables', () => {
  assert.equal(source.includes('@deepseek-ai/dsh-client-ui-primitives'), false)
  assert.equal(source.includes('document.body'), false)
  assert.equal(source.includes('iframe'), false)
  assert.match(source, /slots\.inject\('sidebar\.panellist'/)
  assert.match(source, /slots\.inject\('main'/)
  assert.match(source, /--dsw-alias-bg-base/)
  assert.equal(source.includes('color: #'), false)
  assert.equal(source.includes('background: #'), false)
})

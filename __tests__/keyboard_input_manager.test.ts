import { jest } from '@jest/globals'

const { KeyboardInputManager } = await import(
  '../src/keyboard_input_manager.js'
)

describe('KeyboardInputManager', () => {
  afterEach(() => {
    jest.resetAllMocks()
  })

  describe('constructor', () => {
    it('Sets events and listens', async () => {
      // Lab 3: Git Bisect
      const listen = jest
        .spyOn(KeyboardInputManager, 'listen')
        .mockImplementation(() => {})

      new KeyboardInputManager()

      expect(KeyboardInputManager.events).toMatchObject({})
      expect(listen).toHaveBeenCalledTimes(1)
    })
  })
})

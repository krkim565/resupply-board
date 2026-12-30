import { getServerUnits, subscribeToUnitEvents } from './mockServer'

export type MockSocketEvents = {
  connect: () => void
  disconnect: () => void
  snapshot: (payload: unknown) => void
  unit: (payload: unknown) => void
}

type MockSocketEventName = keyof MockSocketEvents

export type MockSocket = {
  readonly connected: boolean
  connect(): MockSocket
  disconnect(): MockSocket
  on<E extends MockSocketEventName>(
    event: E,
    handler: MockSocketEvents[E],
  ): MockSocket
  off<E extends MockSocketEventName>(
    event: E,
    handler: MockSocketEvents[E],
  ): MockSocket
}

class MockSocketClient implements MockSocket {
  private isConnected = false
  private readonly handlers = new Map<
    MockSocketEventName,
    Set<MockSocketEvents[MockSocketEventName]>
  >()
  private unsubscribe: (() => void) | null = null

  get connected() {
    return this.isConnected
  }

  on<E extends MockSocketEventName>(
    event: E,
    handler: MockSocketEvents[E],
  ): MockSocket {
    const existing = this.handlers.get(event) ?? new Set()
    existing.add(handler)
    this.handlers.set(event, existing)
    return this
  }

  off<E extends MockSocketEventName>(
    event: E,
    handler: MockSocketEvents[E],
  ): MockSocket {
    this.handlers.get(event)?.delete(handler)
    return this
  }

  connect(): MockSocket {
    if (this.isConnected) return this

    this.isConnected = true
    this.unsubscribe = subscribeToUnitEvents((event) => {
      if (!this.isConnected) return
      this.emit('unit', event)
    })
    this.emit('connect')
    this.emit('snapshot', getServerUnits())
    return this
  }

  disconnect(): MockSocket {
    if (!this.isConnected) return this

    this.isConnected = false
    this.unsubscribe?.()
    this.unsubscribe = null
    this.emit('disconnect')
    return this
  }

  private emit<E extends MockSocketEventName>(
    event: E,
    ...args: Parameters<MockSocketEvents[E]>
  ) {
    const listeners = this.handlers.get(event)
    if (!listeners) return
    for (const handler of listeners) {
      ;(handler as (...handlerArgs: Parameters<MockSocketEvents[E]>) => void)(
        ...args,
      )
    }
  }
}

export function createMockSocket(): MockSocket {
  return new MockSocketClient()
}

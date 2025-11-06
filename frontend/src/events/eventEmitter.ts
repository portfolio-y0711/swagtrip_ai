import { EventType, EventPayload, EventListener } from './eventTypes'

class EventEmitter {
  private listeners: Map<EventType, Set<EventListener<EventType>>> = new Map()

  on<T extends EventType>(event: T, listener: EventListener<T>): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set())
    }
    
    this.listeners.get(event)!.add(listener as EventListener<EventType>)
    
    // Return unsubscribe function
    return () => {
      this.listeners.get(event)?.delete(listener as EventListener<EventType>)
    }
  }

  emit<T extends EventType>(event: T, payload: EventPayload[T]): void {
    const eventListeners = this.listeners.get(event)
    if (eventListeners) {
      eventListeners.forEach(listener => {
        try {
          listener(payload)
        } catch (error) {
          console.error(`Error in event listener for ${event}:`, error)
        }
      })
    }
  }

  off<T extends EventType>(event: T, listener: EventListener<T>): void {
    this.listeners.get(event)?.delete(listener as EventListener<EventType>)
  }

  removeAllListeners(event?: EventType): void {
    if (event) {
      this.listeners.delete(event)
    } else {
      this.listeners.clear()
    }
  }
}

export const eventBus = new EventEmitter()
export default eventBus

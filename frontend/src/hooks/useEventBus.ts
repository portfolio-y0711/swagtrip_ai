import { useCallback } from 'react'
import { EventType, EventPayload } from '../events/eventTypes'
import { eventBus } from '../events/eventEmitter'

export const useEventBus = () => {
  const emit = useCallback(<T extends EventType>(event: T, payload: EventPayload[T]) => {
    eventBus.emit(event, payload)
  }, [])

  return { emit }
}

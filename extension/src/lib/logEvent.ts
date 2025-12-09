import { getConfig } from '../config'
import { Event } from '../types'

export async function logEvent(event: Event) {
  const config = await getConfig()

  try {
    const response = await fetch(`${config.phishcatch_server}/log`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event),
    })

    return response.ok
  } catch (error) {
    return false
  }
}

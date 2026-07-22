function getCollection(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveCollection(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

export function getStreamers() {
  return getCollection('titanium_streamers')
}

export function addAcademyLead(lead) {
  const leads = getCollection('titanium_academy_leads')
  leads.push({ ...lead, id: crypto.randomUUID(), createdAt: new Date().toISOString() })
  saveCollection('titanium_academy_leads', leads)
}

export function getAcademyLeads() {
  return getCollection('titanium_academy_leads')
}

export function addSimulatedOrder(order) {
  const orders = getCollection('titanium_simulated_orders')
  orders.push({ ...order, id: crypto.randomUUID(), createdAt: new Date().toISOString() })
  saveCollection('titanium_simulated_orders', orders)
}

export function getSimulatedOrders() {
  return getCollection('titanium_simulated_orders')
}

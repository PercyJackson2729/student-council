import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL      = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// ─── AUTH ─────────────────────────────────────────────────────────────────────

export async function signUp(email, password, fullName) {
  const { data, error } = await supabase.auth.signUp({
    email, password,
    options: { data: { full_name: fullName } },
  })
  if (error) throw error
  return data
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getSession() {
  const { data } = await supabase.auth.getSession()
  return data.session
}

export async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  if (error) throw error
  return data
}

// ─── IDEAS ────────────────────────────────────────────────────────────────────

export async function fetchIdeas(userId = null) {
  const { data, error } = await supabase
    .from('ideas')
    .select(`*, profiles:author_id ( full_name ), idea_votes ( user_id )`)
    .order('votes_count', { ascending: false })
  if (error) throw error
  return data.map(idea => ({
    ...idea,
    author_name: idea.profiles?.full_name ?? 'Anonymous',
    voted: userId ? (idea.idea_votes?.some(v => v.user_id === userId) ?? false) : false,
    days: Math.floor((Date.now() - new Date(idea.created_at)) / 86400000),
  }))
}

export async function submitIdea({ title, description, category, authorId }) {
  const { data, error } = await supabase
    .from('ideas')
    .insert({ title, description, category, author_id: authorId })
    .select().single()
  if (error) throw error
  return data
}

export async function toggleIdeaVote(ideaId, userId) {
  const { data, error } = await supabase.rpc('toggle_idea_vote', {
    p_idea_id: ideaId,
    p_user_id: userId,
  })
  if (error) throw error
  return data
}

// ─── CONCERNS ─────────────────────────────────────────────────────────────────

export async function fetchConcerns(userId = null) {
  const { data, error } = await supabase
    .from('concerns')
    .select(`*, profiles:author_id ( full_name ), concern_upvotes ( user_id )`)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data.map(c => ({
    ...c,
    author: c.is_anonymous ? 'Anonymous' : (c.profiles?.full_name ?? 'Student'),
    upvoted: userId ? (c.concern_upvotes?.some(v => v.user_id === userId) ?? false) : false,
    upvotes: c.upvotes_count,
    days: Math.floor((Date.now() - new Date(c.created_at)) / 86400000),
  }))
}

export async function submitConcern({ title, body, category, authorId, isAnonymous }) {
  const { data, error } = await supabase
    .from('concerns')
    .insert({
      title, body, category,
      author_id: isAnonymous ? null : authorId,
      is_anonymous: isAnonymous,
      status: 'Submitted',
    })
    .select().single()
  if (error) throw error
  return data
}

export async function toggleConcernUpvote(concernId, userId) {
  const { data: existing } = await supabase
    .from('concern_upvotes')
    .select('concern_id')
    .eq('concern_id', concernId)
    .eq('user_id', userId)
    .maybeSingle()

  if (existing) {
    await supabase.from('concern_upvotes').delete()
      .eq('concern_id', concernId).eq('user_id', userId)
    await supabase.from('concerns')
      .update({ upvotes_count: supabase.raw('upvotes_count - 1') })
      .eq('id', concernId)
  } else {
    await supabase.from('concern_upvotes').insert({ concern_id: concernId, user_id: userId })
    await supabase.from('concerns')
      .update({ upvotes_count: supabase.raw('upvotes_count + 1') })
      .eq('id', concernId)
  }
}

export async function updateConcernStatus(concernId, status, adminNote = null) {
  const { error } = await supabase
    .from('concerns')
    .update({ status, ...(adminNote && { admin_note: adminNote }) })
    .eq('id', concernId)
  if (error) throw error
}

// ─── EVENTS ───────────────────────────────────────────────────────────────────

export async function fetchEvents(userId = null) {
  const { data, error } = await supabase
    .from('events')
    .select(`*, event_rsvps ( user_id, type )`)
    .gte('date', new Date().toISOString())
    .order('date', { ascending: true })
  if (error) throw error
  return data.map(e => ({
    ...e,
    rsvp: userId ? (e.event_rsvps?.some(r => r.user_id === userId && r.type === 'attending') ?? false) : false,
    volunteering: userId ? (e.event_rsvps?.some(r => r.user_id === userId && r.type === 'volunteering') ?? false) : false,
    spots: e.volunteer_spots - (e.event_rsvps?.filter(r => r.type === 'volunteering').length ?? 0),
    highlight: e.is_featured,
    emoji: '📅',
  }))
}

export async function createEvent({ title, description, date, venue, category, volunteerSpots, isFeatured, coverUrl }) {
  const { data, error } = await supabase
    .from('events')
    .insert({ title, description, date, venue, category, volunteer_spots: volunteerSpots, is_featured: isFeatured, cover_url: coverUrl })
    .select().single()
  if (error) throw error
  return data
}

export async function rsvpEvent(eventId, userId, type = 'attending') {
  const { data: existing } = await supabase
    .from('event_rsvps')
    .select('event_id')
    .eq('event_id', eventId).eq('user_id', userId).eq('type', type)
    .maybeSingle()

  if (existing) {
    const { error } = await supabase.from('event_rsvps').delete()
      .eq('event_id', eventId).eq('user_id', userId).eq('type', type)
    if (error) throw error
    return false
  } else {
    const { error } = await supabase.from('event_rsvps')
      .insert({ event_id: eventId, user_id: userId, type })
    if (error) throw error
    return true
  }
}

export async function deleteEvent(id) {
  const { error } = await supabase.from('events').delete().eq('id', id)
  if (error) throw error
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────

export async function fetchGallery(collection = null) {
  let query = supabase.from('gallery_items').select('*').order('created_at', { ascending: false })
  if (collection && collection !== 'All') query = query.eq('collection', collection)
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function uploadGalleryImage({ file, title, caption, collection, uploadedBy }) {
  const ext = file.name.split('.').pop()
  const path = `gallery/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('council-media').upload(path, file)
  if (uploadError) throw uploadError

  const { data: { publicUrl } } = supabase.storage
    .from('council-media').getPublicUrl(path)

  const { data, error } = await supabase
    .from('gallery_items')
    .insert({ title, caption, collection, image_url: publicUrl, uploaded_by: uploadedBy })
    .select().single()
  if (error) throw error
  return data
}

export async function deleteGalleryItem(id) {
  const { error } = await supabase.from('gallery_items').delete().eq('id', id)
  if (error) throw error
}

// ─── ADMIN ────────────────────────────────────────────────────────────────────

export async function fetchAllUsers() {
  const { data, error } = await supabase
    .from('profiles').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function updateUserRole(userId, role) {
  const { error } = await supabase.from('profiles').update({ role }).eq('id', userId)
  if (error) throw error
}
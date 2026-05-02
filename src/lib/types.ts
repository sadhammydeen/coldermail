export type LeadStatus = 'New' | 'Drafting' | 'Sent' | 'Rejected'

export interface Lead {
  id: string
  user_id: string
  reddit_handle: string
  source_subreddit: string
  post_content: string
  intent_snippet?: string
  status: LeadStatus
  created_at: string
}

export interface Profile {
  id: string
  full_name: string
  avatar_url: string
  email: string
  plan: 'free' | 'pro'
}

export interface Campaign {
  id: string
  user_id: string
  name: string
  status: 'Active' | 'Paused' | 'Draft'
  created_at: string
}

export interface Template {
  id: string
  user_id: string
  name: string
  body: string
  created_at: string
}

import Stripe from 'stripe'
import { STRIPE_CLIENT_SECRET } from './env.js'

const stripe = new Stripe(STRIPE_CLIENT_SECRET)

export default stripe
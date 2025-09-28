import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../lib/api'

export default function RegisterPage() {
	const navigate = useNavigate()
	const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' })
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)

	async function onSubmit(e) {
		e.preventDefault()
		setLoading(true)
		setError('')
		try {
			await api.post('/auth/register', form)
			navigate('/login')
		} catch (err) {
			setError(err.response?.data?.error || 'Registration failed')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div style={{ 
			maxWidth: 400, margin: '40px auto', padding: '32px', borderRadius: '16px', 
			boxShadow: '0 8px 24px rgba(0,0,0,0.15)', background: 'linear-gradient(135deg, #2196f3, #64b5f6)', 
			fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', color: 'white'
		}}>
			<h2 style={{ textAlign: 'center', marginBottom: '24px' }}>Register</h2>
			<form onSubmit={onSubmit}>
				<input type="text" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required
					style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: 'none' }} />
				<input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required
					style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: 'none' }} />
				<input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required
					style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: 'none' }} />
				<select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}
					style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: 'none' }}>
					<option value="user">Register as Customer</option>
					<option value="admin">Register as Admin</option>
				</select>
				<button disabled={loading} type="submit"
					style={{ width: '100%', padding: 12, borderRadius: 8, border: 'none', background: '#1976d2', color: 'white', fontWeight: 500 }}>
					{loading ? 'Creating...' : 'Register'}
				</button>
				{error && <p style={{ color: '#ffcccb', marginTop: 12 }}>{error}</p>}
			</form>
			<p style={{ textAlign: 'center', marginTop: 16 }}>Already have an account? 
				<Link to="/login" style={{ color: '#e3f2fd', fontWeight: 500, textDecoration: 'underline' }}> Login</Link>
			</p>
		</div>
	)
}

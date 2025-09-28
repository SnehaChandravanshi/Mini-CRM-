import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../lib/api'
import { useAuthStore } from '../store/authStore'

export default function LoginPage() {
	const navigate = useNavigate()
	const login = useAuthStore((s) => s.login)
	const [form, setForm] = useState({ email: '', password: '' })
	const [mode, setMode] = useState('customer') // 'customer' | 'admin'
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)

	async function onSubmit(e) {
		e.preventDefault()
		setLoading(true)
		setError('')
		try {
			const { data } = await api.post('/auth/login', form)
			if (mode === 'admin' && data.user.role !== 'admin') {
				setError('This account is not an admin. Switch to Customer login or use an admin account.')
				return
			}
			login({ token: data.token, user: data.user })
			navigate('/')
		} catch (err) {
			setError(err.response?.data?.error || 'Login failed')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div style={{ 
			width: '100%',
			minHeight: '100vh',
			margin: 0,
			padding: '20px',
			boxSizing: 'border-box',
			background: 'linear-gradient(135deg, #2196f3 0%, #64b5f6 100%)',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
		  }}>
			<div style={{ 
				backgroundColor: 'white',
				borderRadius: '16px',
				boxShadow: '0 8px 24px rgba(33, 150, 243, 0.2), 0 6px 12px rgba(33, 150, 243, 0.1)',
				border: '1px solid #90caf9',
				overflow: 'hidden',
				width: '100%',
				maxWidth: '420px'
			}}>
				<div style={{ padding: '32px 32px 16px' }}>
					<h2 style={{ 
						fontSize: '24px',
						fontWeight: '700',
						color: '#1565c0',
						textAlign: 'center',
						margin: '0 0 8px',
						letterSpacing: '-0.025em'
					}}>Welcome Back</h2>
					<p style={{
						color: '#1e88e5',
						textAlign: 'center',
						fontSize: '14px',
						margin: '0 0 24px'
					}}>Sign in to your account</p>
					
					<div style={{
						backgroundColor: '#e3f2fd',
						borderRadius: '12px',
						padding: '4px',
						marginBottom: '24px'
					}}>
						<div style={{ display: 'flex', gap: '4px' }}>
							<button 
								type="button" 
								onClick={() => setMode('customer')} 
								style={{ 
									flex: 1,
									padding: '10px 16px',
									fontSize: '14px',
									fontWeight: '500',
									borderRadius: '8px',
									border: 'none',
									cursor: 'pointer',
									transition: 'all 0.2s ease',
									background: mode === 'customer' ? 'white' : 'transparent',
									color: mode === 'customer' ? '#0d47a1' : '#64b5f6',
									boxShadow: mode === 'customer' ? '0 1px 3px rgba(0, 0, 0, 0.1)' : 'none'
								}}
							>
								Login as Customer
							</button>
							<button 
								type="button" 
								onClick={() => setMode('admin')} 
								style={{ 
									flex: 1,
									padding: '10px 16px',
									fontSize: '14px',
									fontWeight: '500',
									borderRadius: '8px',
									border: 'none',
									cursor: 'pointer',
									transition: 'all 0.2s ease',
									background: mode === 'admin' ? 'white' : 'transparent',
									color: mode === 'admin' ? '#0d47a1' : '#64b5f6',
									boxShadow: mode === 'admin' ? '0 1px 3px rgba(0, 0, 0, 0.1)' : 'none'
								}}
							>
								Login as Admin
							</button>
						</div>
					</div>
				</div>

				<form onSubmit={onSubmit} style={{ padding: '0 32px 32px' }}>
					<div style={{ marginBottom: '20px' }}>
						<label style={{
							display: 'block',
							fontSize: '14px',
							fontWeight: '500',
							color: '#1565c0',
							marginBottom: '6px'
						}}>Email</label>
						<input
							type="email"
							placeholder="Email"
							value={form.email}
							onChange={(e) => setForm({ ...form, email: e.target.value })}
							required
							style={{
								width: '100%',
								padding: '12px 16px',
								border: '1px solid #90caf9',
								borderRadius: '8px',
								fontSize: '16px',
								outline: 'none',
								transition: 'all 0.2s ease',
								backgroundColor: 'white',
								boxSizing: 'border-box'
							}}
						/>
					</div>
					
					<div style={{ marginBottom: '24px' }}>
						<label style={{
							display: 'block',
							fontSize: '14px',
							fontWeight: '500',
							color: '#1565c0',
							marginBottom: '6px'
						}}>Password</label>
						<input
							type="password"
							placeholder="Password"
							value={form.password}
							onChange={(e) => setForm({ ...form, password: e.target.value })}
							required
							style={{
								width: '100%',
								padding: '12px 16px',
								border: '1px solid #90caf9',
								borderRadius: '8px',
								fontSize: '16px',
								outline: 'none',
								transition: 'all 0.2s ease',
								backgroundColor: 'white',
								boxSizing: 'border-box'
							}}
						/>
					</div>

					<button 
						disabled={loading} 
						type="submit" 
						style={{ 
							width: '100%',
							padding: '12px 16px',
							backgroundColor: loading ? '#90caf9' : '#1976d2',
							color: 'white',
							border: 'none',
							borderRadius: '8px',
							fontSize: '16px',
							fontWeight: '500',
							cursor: loading ? 'not-allowed' : 'pointer',
							transition: 'background-color 0.2s ease'
						}}
					>
						{loading ? 'Logging in...' : 'Login'}
					</button>
					
					{error && (
						<div style={{
							marginTop: '16px',
							padding: '12px 16px',
							backgroundColor: '#e3f2fd',
							border: '1px solid #64b5f6',
							borderRadius: '8px'
						}}>
							<p style={{ 
								color: '#0d47a1',
								fontSize: '14px',
								margin: 0
							}}>{error}</p>
						</div>
					)}
				</form>

				<div style={{
					padding: '24px 32px',
					backgroundColor: '#e3f2fd',
					borderTop: '1px solid #90caf9'
				}}>
					<p style={{
						textAlign: 'center',
						fontSize: '14px',
						color: '#0d47a1',
						margin: 0
					}}>
						Don't have an account? <Link 
							to="/register"
							style={{
								color: '#1976d2',
								textDecoration: 'none',
								fontWeight: '500'
							}}
						>Register</Link>
					</p>
				</div>
			</div>
		</div>
	)
}

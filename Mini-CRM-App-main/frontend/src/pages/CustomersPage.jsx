import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../lib/api'
import { useAuthStore } from '../store/authStore'

export default function CustomersPage() {
	const user = useAuthStore((s) => s.user)
	const isAdmin = user?.role === 'admin'
	const [items, setItems] = useState([])
	const [total, setTotal] = useState(0)
	const [page, setPage] = useState(1)
	const [limit] = useState(10)
	const [search, setSearch] = useState('')
	const [loading, setLoading] = useState(false)
	const [form, setForm] = useState({ name: '', email: '', phone: '', company: '' })
	const [editingId, setEditingId] = useState(null)
	const pages = useMemo(() => Math.ceil(total / limit), [total, limit])

	async function fetchData(p = page, s = search) {
		setLoading(true)
		try {
			const { data } = await api.get('/customers', { params: { page: p, limit, search: s } })
			setItems(data.items)
			setTotal(data.total)
			setPage(data.page)
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchData()
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [])

	async function saveCustomer(e) {
		e.preventDefault()
		if (editingId) {
			if (!isAdmin) {
				alert('Only admins can update customers.')
				return
			}
			try {
				await api.put(`/customers/${editingId}`, form)
			} catch (err) {
				alert(err.response?.data?.error || 'Failed to update customer')
				return
			}
		} else {
			try {
				await api.post('/customers', form)
			} catch (err) {
				alert(err.response?.data?.error || 'Failed to add customer')
				return
			}
		}
		setForm({ name: '', email: '', phone: '', company: '' })
		setEditingId(null)
		fetchData()
	}

	async function editCustomer(c) {
		setEditingId(c._id)
		setForm({ name: c.name, email: c.email, phone: c.phone || '', company: c.company || '' })
	}

	async function deleteCustomer(id) {
		if (!confirm('Delete this customer?')) return
		try {
			await api.delete(`/customers/${id}`)
			fetchData()
		} catch (err) {
			alert(err.response?.data?.error || 'Failed to delete customer (admin only)')
		}
	}

	return (
		<div style={{ 
			minHeight: '100vh',
			background: '#2196F3',
			padding: '24px',
			fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
		}}>
			<div style={{ maxWidth: '1200px', margin: '0 auto' }}>
				{/* Header */}
				<div style={{ 
					background: 'rgba(255, 255, 255, 0.95)',
					borderRadius: '20px',
					padding: '32px',
					marginBottom: '32px',
					boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
					backdropFilter: 'blur(10px)',
					border: '1px solid rgba(255, 255, 255, 0.2)'
				}}>
					<h2 style={{
						fontSize: '32px',
						fontWeight: '700',
						background: 'linear-gradient(135deg, #2196f3 0%, #1e88e5 100%)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
						backgroundClip: 'text',
						margin: '0 0 8px'
					}}>Customer Management</h2>
					<p style={{
						color: '#37474f',
						fontSize: '16px',
						margin: 0
					}}>Manage your customer database and relationships</p>
				</div>

				{/* Search Section */}
				<div style={{ 
					background: 'rgba(255, 255, 255, 0.95)',
					borderRadius: '16px',
					padding: '24px',
					marginBottom: '24px',
					boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
					backdropFilter: 'blur(10px)',
					border: '1px solid rgba(255, 255, 255, 0.2)'
				}}>
					<div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
						<input 
							value={search} 
							onChange={(e) => setSearch(e.target.value)} 
							placeholder="Search customers by name or email..."
							style={{
								flex: 1,
								minWidth: '300px',
								padding: '12px 16px',
								border: '2px solid #bbdefb',
								borderRadius: '12px',
								fontSize: '16px',
								outline: 'none',
								transition: 'all 0.3s ease',
								background: 'white'
							}}
							onFocus={(e) => {
								e.target.style.borderColor = '#2196f3'
								e.target.style.boxShadow = '0 0 0 3px rgba(33, 150, 243, 0.1)'
							}}
							onBlur={(e) => {
								e.target.style.borderColor = '#bbdefb'
								e.target.style.boxShadow = 'none'
							}}
						/>
						<button 
							onClick={() => fetchData(1, search)}
							style={{
								padding: '12px 24px',
								background: 'linear-gradient(135deg, #2196f3 0%, #1e88e5 100%)',
								color: 'white',
								border: 'none',
								borderRadius: '12px',
								fontSize: '16px',
								fontWeight: '600',
								cursor: 'pointer',
								transition: 'transform 0.2s ease',
								boxShadow: '0 4px 6px -1px rgba(33, 150, 243, 0.3)'
							}}
							onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
							onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
						>
							Search
						</button>
						{loading && (
							<div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#2196f3' }}>
								<div style={{
									width: '20px',
									height: '20px',
									border: '2px solid #bbdefb',
									borderTop: '2px solid #2196f3',
									borderRadius: '50%',
									animation: 'spin 1s linear infinite'
								}}></div>
								<span style={{ fontSize: '14px', fontWeight: '500' }}>Loading...</span>
							</div>
						)}
					</div>
				</div>

				{/* Add/Edit Customer Form */}
				<div style={{ 
					background: 'rgba(255, 255, 255, 0.95)',
					borderRadius: '16px',
					padding: '24px',
					marginBottom: '24px',
					boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
					backdropFilter: 'blur(10px)',
					border: '1px solid rgba(255, 255, 255, 0.2)'
				}}>
					<h3 style={{
						fontSize: '20px',
						fontWeight: '600',
						color: '#1f2937',
						margin: '0 0 20px'
					}}>{editingId ? 'Edit Customer' : 'Add New Customer'}</h3>
					
					<form onSubmit={saveCustomer}>
						<div style={{ 
							display: 'grid', 
							gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
							gap: '16px',
							marginBottom: '20px'
						}}>
							<div>
								<label style={{
									display: 'block',
									fontSize: '14px',
									fontWeight: '500',
									color: '#374151',
									marginBottom: '6px'
								}}>Name *</label>
								<input 
									required 
									placeholder="Customer name" 
									value={form.name} 
									onChange={(e) => setForm({ ...form, name: e.target.value })}
									style={{
										width: '100%',
										padding: '12px 16px',
										border: '2px solid #bbdefb',
										borderRadius: '8px',
										fontSize: '16px',
										outline: 'none',
										transition: 'border-color 0.2s ease',
										boxSizing: 'border-box'
									}}
									onFocus={(e) => e.target.style.borderColor = '#2196f3'}
									onBlur={(e) => e.target.style.borderColor = '#bbdefb'}
								/>
							</div>


							
							<div>
								<label style={{
									display: 'block',
									fontSize: '14px',
									fontWeight: '500',
									color: '#374151',
									marginBottom: '6px'
								}}>Email *</label>
								<input 
									required 
									type="email" 
									placeholder="customer@email.com" 
									value={form.email} 
									onChange={(e) => setForm({ ...form, email: e.target.value })}
									style={{
										width: '100%',
										padding: '12px 16px',
										border: '2px solid #bbdefb',
										borderRadius: '8px',
										fontSize: '16px',
										outline: 'none',
										transition: 'border-color 0.2s ease',
										boxSizing: 'border-box'
									}}
									onFocus={(e) => e.target.style.borderColor = '#2196f3'}
									onBlur={(e) => e.target.style.borderColor = '#bbdefb'}
								/>
							</div>

							<div>
								<label style={{
									display: 'block',
									fontSize: '14px',
									fontWeight: '500',
									color: '#374151',
									marginBottom: '6px'
								}}>Phone</label>
								<input 
									placeholder="Phone number" 
									value={form.phone} 
									onChange={(e) => setForm({ ...form, phone: e.target.value })}
									style={{
										width: '100%',
										padding: '12px 16px',
										border: '2px solid #bbdefb',
										borderRadius: '8px',
										fontSize: '16px',
										outline: 'none',
										transition: 'border-color 0.2s ease',
										boxSizing: 'border-box'
									}}
									onFocus={(e) => e.target.style.borderColor = '#2196f3'}
									onBlur={(e) => e.target.style.borderColor = '#bbdefb'}
								/>
							</div>

							<div>
								<label style={{
									display: 'block',
									fontSize: '14px',
									fontWeight: '500',
									color: '#374151',
									marginBottom: '6px'
								}}>Company</label>
								<input 
									placeholder="Company name" 
									value={form.company} 
									onChange={(e) => setForm({ ...form, company: e.target.value })}
									style={{
										width: '100%',
										padding: '12px 16px',
										border: '2px solid #bbdefb',
										borderRadius: '8px',
										fontSize: '16px',
										outline: 'none',
										transition: 'border-color 0.2s ease',
										boxSizing: 'border-box'
									}}
									onFocus={(e) => e.target.style.borderColor = '#2196f3'}
									onBlur={(e) => e.target.style.borderColor = '#bbdefb'}
								/>
							</div>
						</div>

						<div style={{ display: 'flex', gap: '12px' }}>
							<button 
								type="submit"
								style={{
									padding: '12px 24px',
									background: editingId ? 'linear-gradient(135deg, #43a047 0%, #2e7d32 100%)' : 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
									color: 'white',
									border: 'none',
									borderRadius: '8px',
									fontSize: '16px',
									fontWeight: '600',
									cursor: 'pointer',
									transition: 'transform 0.2s ease'
								}}
								onMouseEnter={(e) => e.target.style.transform = 'translateY(-1px)'}
								onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
							>
								{editingId ? 'Update Customer' : 'Add Customer'}
							</button>
							{editingId && (
								<button 
									onClick={() => { setEditingId(null); setForm({ name: '', email: '', phone: '', company: '' }) }} 
									type="button"
									style={{
										padding: '12px 24px',
										background: 'linear-gradient(135deg, #e53935 0%, #b71c1c 100%)',
										color: 'white',
										border: 'none',
										borderRadius: '8px',
										fontSize: '16px',
										fontWeight: '600',
										cursor: 'pointer',
										transition: 'transform 0.2s ease'
									}}
									onMouseEnter={(e) => e.target.style.transform = 'translateY(-1px)'}
									onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
								>
									Cancel
								</button>
							)}
						</div>
					</form>
				</div>

				{/* Customer Table */}
				<div style={{ 
					background: 'rgba(255, 255, 255, 0.95)',
					borderRadius: '16px',
					overflow: 'hidden',
					boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
					backdropFilter: 'blur(10px)',
					border: '1px solid rgba(255, 255, 255, 0.2)',
					marginBottom: '24px'
				}}>
					<div style={{
						background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
						padding: '16px 24px',
						borderBottom: '1px solid #e5e7eb'
					}}>
						<h3 style={{
							fontSize: '18px',
							fontWeight: '600',
							color: '#1f2937',
							margin: 0
						}}>Customer List ({total} total)</h3>
					</div>

					<div style={{ overflowX: 'auto' }}>
						<table style={{ 
							width: '100%', 
							borderCollapse: 'collapse',
							fontSize: '14px'
						}}>
							<thead>
								<tr style={{ background: '#f1f8e9' }}>
									<th style={{
										padding: '16px 24px',
										textAlign: 'left',
										fontWeight: '600',
										color: '#374151',
										borderBottom: '1px solid #e5e7eb'
									}}>Name</th>
									<th style={{
										padding: '16px 24px',
										textAlign: 'left',
										fontWeight: '600',
										color: '#374151',
										borderBottom: '1px solid #e5e7eb'
									}}>Email</th>
									<th style={{
										padding: '16px 24px',
										textAlign: 'left',
										fontWeight: '600',
										color: '#374151',
										borderBottom: '1px solid #e5e7eb'
									}}>Phone</th>
									<th style={{
										padding: '16px 24px',
										textAlign: 'left',
										fontWeight: '600',
										color: '#374151',
										borderBottom: '1px solid #e5e7eb'
									}}>Company</th>
									<th style={{
										padding: '16px 24px',
										textAlign: 'left',
										fontWeight: '600',
										color: '#374151',
										borderBottom: '1px solid #e5e7eb'
									}}>Actions</th>
								</tr>
							</thead>
							<tbody>
								{items.map((c, index) => (
									<tr key={c._id} style={{ 
										background: index % 2 === 0 ? 'white' : '#f1f8e9',
										transition: 'background-color 0.2s ease'
									}}>
										<td style={{
											padding: '16px 24px',
											borderBottom: '1px solid #f3f4f6',
											fontWeight: '500',
											color: '#1f2937'
										}}>{c.name}</td>
										<td style={{
											padding: '16px 24px',
											borderBottom: '1px solid #f3f4f6',
											color: '#6b7280'
										}}>{c.email}</td>
										<td style={{
											padding: '16px 24px',
											borderBottom: '1px solid #f3f4f6',
											color: '#6b7280'
										}}>{c.phone || '-'}</td>
										<td style={{
											padding: '16px 24px',
											borderBottom: '1px solid #f3f4f6',
											color: '#6b7280'
										}}>{c.company || '-'}</td>
										<td style={{
											padding: '16px 24px',
											borderBottom: '1px solid #f3f4f6'
										}}>
											<div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
												{isAdmin && (
													<>
														<button 
															onClick={() => editCustomer(c)}
															style={{
																padding: '6px 12px',
																background: '#1e88e5',
																color: 'white',
																border: 'none',
																borderRadius: '6px',
																fontSize: '12px',
																fontWeight: '500',
																cursor: 'pointer',
																transition: 'background-color 0.2s ease'
															}}
															onMouseEnter={(e) => e.target.style.background = '#1565c0'}
															onMouseLeave={(e) => e.target.style.background = '#1e88e5'}
														>
															Edit
														</button>
														<button 
															onClick={() => deleteCustomer(c._id)}
															style={{
																padding: '6px 12px',
																background: '#e53935',
																color: 'white',
																border: 'none',
																borderRadius: '6px',
																fontSize: '12px',
																fontWeight: '500',
																cursor: 'pointer',
																transition: 'background-color 0.2s ease'
															}}
															onMouseEnter={(e) => e.target.style.background = '#b71c1c'}
															onMouseLeave={(e) => e.target.style.background = '#e53935'}
														>
															Delete
														</button>
													</>
												)}
												<Link 
													to={`/customers/${c._id}`}
													style={{
														padding: '6px 12px',
														background: '#43a047',
														color: 'white',
														textDecoration: 'none',
														borderRadius: '6px',
														fontSize: '12px',
														fontWeight: '500',
														transition: 'background-color 0.2s ease',
														display: 'inline-block'
													}}
													onMouseEnter={(e) => e.target.style.background = '#2e7d32'}
													onMouseLeave={(e) => e.target.style.background = '#43a047'}
												>
													View
												</Link>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
								{/* Pagination */} 
				<div style={{ 
					background: 'rgba(255, 255, 255, 0.95)',
					borderRadius: '12px',
					padding: '16px 24px',
					boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
					backdropFilter: 'blur(10px)',
					border: '1px solid rgba(255, 255, 255, 0.2)'
				}}>
					<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px' }}>
						<button 
							disabled={page <= 1} 
							onClick={() => fetchData(page - 1, search)}
							style={{
								padding: '8px 16px',
								background: page <= 1 ? '#f3f4f6' : 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
								color: page <= 1 ? '#9ca3af' : 'white',
								border: 'none',
								borderRadius: '8px',
								fontSize: '14px',
								fontWeight: '500',
								cursor: page <= 1 ? 'not-allowed' : 'pointer',
								transition: 'transform 0.2s ease'
							}}
							onMouseEnter={(e) => { if (page > 1) e.target.style.transform = 'translateY(-1px)'; }}
							onMouseLeave={(e) => { if (page > 1) e.target.style.transform = 'translateY(0)'; }}
						>
							Previous
						</button>
						
						<span style={{
							fontSize: '16px',
							fontWeight: '600',
							color: '#374151',
							padding: '0 16px'
						}}>
							Page {page} of {pages || 1}
						</span>
						
						<button 
							disabled={page >= pages} 
							onClick={() => fetchData(page + 1, search)}
							style={{
								padding: '8px 16px',
								background: page >= pages ? '#f3f4f6' : 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
								color: page >= pages ? '#9ca3af' : 'white',
								border: 'none',
								borderRadius: '8px',
								fontSize: '14px',
								fontWeight: '500',
								cursor: page >= pages ? 'not-allowed' : 'pointer',
								transition: 'transform 0.2s ease'
							}}
							onMouseEnter={(e) => { if (page < pages) e.target.style.transform = 'translateY(-1px)'; }}
							onMouseLeave={(e) => { if (page < pages) e.target.style.transform = 'translateY(0)'; }}
						>
							Next
						</button>
					</div>
				</div>
			</div>

			<style>{`
				@keyframes spin {
					0% { transform: rotate(0deg); }
					100% { transform: rotate(360deg); }
				}
			`}</style>
		</div>
	)
}



import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../lib/api'

export default function CustomerDetailPage() {
	const { id } = useParams()
	const [customer, setCustomer] = useState(null)
	const [leads, setLeads] = useState([])
	const [statusFilter, setStatusFilter] = useState('')
	const [leadForm, setLeadForm] = useState({ title: '', description: '', status: 'New', value: 0 })
	const [editingLeadId, setEditingLeadId] = useState(null)

	async function loadCustomer() {
		const { data } = await api.get(`/customers/${id}`)
		setCustomer(data.customer)
	}
	async function loadLeads() {
		const { data } = await api.get(`/leads/${id}/leads`, { params: { status: statusFilter || undefined } })
		setLeads(data)
	}
	useEffect(() => {
		loadCustomer()
	}, [id])
	useEffect(() => {
		loadLeads()
	}, [id, statusFilter])

	async function saveLead(e) {
		e.preventDefault()
		if (editingLeadId) {
			await api.put(`/leads/lead/${editingLeadId}`, leadForm)
		} else {
			await api.post(`/leads/${id}/leads`, leadForm)
		}
		setEditingLeadId(null)
		setLeadForm({ title: '', description: '', status: 'New', value: 0 })
		loadLeads()
	}

	function editLead(l) {
		setEditingLeadId(l._id)
		setLeadForm({ title: l.title, description: l.description || '', status: l.status, value: l.value || 0 })
	}

	async function deleteLead(leadId) {
		if (!confirm('Delete lead?')) return
		await api.delete(`/leads/lead/${leadId}`)
		loadLeads()
	}

	const getStatusColor = (status) => {
		switch (status) {
			case 'New': return { bg: '#BBDEFB', text: '#0D47A1', border: '#2196F3' }
			case 'Contacted': return { bg: '#B3E5FC', text: '#01579B', border: '#03A9F4' }
			case 'Converted': return { bg: '#C8E6C9', text: '#1B5E20', border: '#4CAF50' }
			case 'Lost': return { bg: '#FFCDD2', text: '#B71C1C', border: '#F44336' }
			default: return { bg: '#E3F2FD', text: '#0D47A1', border: '#90CAF9' }
		}
	}

	return (
		<div style={{ 
			minHeight: '100vh',
			background: 'linear-gradient(135deg, #2196F3 0%, #0D47A1 100%)',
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
						background: 'linear-gradient(135deg, #2196F3 0%, #0D47A1 100%)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
						backgroundClip: 'text',
						margin: '0 0 8px'
					}}>Customer Profile</h2>
					<p style={{
						color: '#6b7280',
						fontSize: '16px',
						margin: 0
					}}>Manage customer details and associated leads</p>
				</div>

				{/* Customer Information Card */}
				<div style={{ 
					background: 'rgba(255, 255, 255, 0.95)',
					borderRadius: '16px',
					padding: '24px',
					marginBottom: '24px',
					boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
					backdropFilter: 'blur(10px)',
					border: '1px solid rgba(255, 255, 255, 0.2)'
				}}>
					<div style={{
						background: 'linear-gradient(135deg, #2196F3 0%, #0D47A1 100%)',
						padding: '16px 24px',
						borderRadius: '12px',
						marginBottom: '20px'
					}}>
						<h3 style={{
							fontSize: '20px',
							fontWeight: '600',
							color: 'white',
							margin: 0,
							textAlign: 'center'
						}}>Customer Information</h3>
					</div>
					
					{customer ? (
						<div style={{ 
							display: 'grid', 
							gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
							gap: '20px' 
						}}>
							<div style={{
								background: '#f8fafc',
								padding: '16px',
								borderRadius: '12px',
								border: '2px solid #e2e8f0'
							}}>
								<div style={{
									fontSize: '14px',
									fontWeight: '500',
									color: '#64748b',
									marginBottom: '4px'
								}}>Full Name</div>
								<div style={{
									fontSize: '18px',
									fontWeight: '600',
									color: '#1e293b'
								}}>{customer.name}</div>
							</div>
							
							<div style={{
								background: '#f8fafc',
								padding: '16px',
								borderRadius: '12px',
								border: '2px solid #e2e8f0'
							}}>
								<div style={{
									fontSize: '14px',
									fontWeight: '500',
									color: '#64748b',
									marginBottom: '4px'
								}}>Email Address</div>
								<div style={{
									fontSize: '18px',
									fontWeight: '600',
									color: '#1e293b'
								}}>{customer.email}</div>
							</div>
							
							<div style={{
								background: '#f8fafc',
								padding: '16px',
								borderRadius: '12px',
								border: '2px solid #e2e8f0'
							}}>
								<div style={{
									fontSize: '14px',
									fontWeight: '500',
									color: '#64748b',
									marginBottom: '4px'
								}}>Phone Number</div>
								<div style={{
									fontSize: '18px',
									fontWeight: '600',
									color: '#1e293b'
								}}>{customer.phone || 'Not provided'}</div>
							</div>
							
							<div style={{
								background: '#f8fafc',
								padding: '16px',
								borderRadius: '12px',
								border: '2px solid #e2e8f0'
							}}>
								<div style={{
									fontSize: '14px',
									fontWeight: '500',
									color: '#64748b',
									marginBottom: '4px'
								}}>Company</div>
								<div style={{
									fontSize: '18px',
									fontWeight: '600',
									color: '#1e293b'
								}}>{customer.company || 'Not provided'}</div>
							</div>
						</div>
					) : (
						<div style={{
							textAlign: 'center',
							padding: '40px',
							color: '#6b7280'
						}}>
							<div style={{
								width: '40px',
								height: '40px',
								border: '3px solid #e5e7eb',
								borderTop: '3px solid #2196F3',
								borderRadius: '50%',
								animation: 'spin 1s linear infinite',
								margin: '0 auto 16px'
							}}></div>
							<p style={{ fontSize: '16px', margin: 0 }}>Loading customer information...</p>
						</div>
					)}
				</div>

				{/* Leads Section */}
				<div style={{ 
					background: 'rgba(255, 255, 255, 0.95)',
					borderRadius: '16px',
					padding: '24px',
					marginBottom: '24px',
					boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
					backdropFilter: 'blur(10px)',
					border: '1px solid rgba(255, 255, 255, 0.2)'
				}}>
					<div style={{
						background: 'linear-gradient(135deg, #1976D2 0%, #0D47A1 100%)',
						padding: '16px 24px',
						borderRadius: '12px',
						marginBottom: '20px'
					}}>
						<h3 style={{
							fontSize: '20px',
							fontWeight: '600',
							color: 'white',
							margin: 0,
							textAlign: 'center'
						}}>Lead Management</h3>
					</div>

					{/* Status Filter */}
					<div style={{ marginBottom: '20px' }}>
						<label style={{
							display: 'block',
							fontSize: '14px',
							fontWeight: '500',
							color: '#374151',
							marginBottom: '8px'
						}}>Filter by Status</label>
						<select 
							value={statusFilter} 
							onChange={(e) => setStatusFilter(e.target.value)}
							style={{
								padding: '10px 16px',
								border: '2px solid #e5e7eb',
								borderRadius: '8px',
								fontSize: '16px',
								outline: 'none',
								transition: 'border-color 0.2s ease',
								background: 'white',
								minWidth: '200px'
							}}
							onFocus={(e) => e.target.style.borderColor = '#2196F3'}
							onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
						>
							<option value="">All Statuses</option>
							<option value="New">New</option>
							<option value="Contacted">Contacted</option>
							<option value="Converted">Converted</option>
							<option value="Lost">Lost</option>
						</select>
					</div>


					{/* Add/Edit Lead Form */}
					<div style={{
						background: '#f8fafc',
						padding: '20px',
						borderRadius: '12px',
						marginBottom: '24px',
						border: '1px solid #e2e8f0'
					}}>
						<h4 style={{
							fontSize: '18px',
							fontWeight: '600',
							color: '#1f2937',
							margin: '0 0 16px'
						}}>{editingLeadId ? 'Edit Lead' : 'Add New Lead'}</h4>
						
						<form onSubmit={saveLead}>
							<div style={{ 
								display: 'grid', 
								gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
								gap: '16px',
								marginBottom: '16px'
							}}>
								<div>
									<label style={{
										display: 'block',
										fontSize: '14px',
										fontWeight: '500',
										color: '#374151',
										marginBottom: '6px'
									}}>Title *</label>
									<input 
										required 
										placeholder="Lead title" 
										value={leadForm.title} 
										onChange={(e) => setLeadForm({ ...leadForm, title: e.target.value })}
										style={{
											width: '100%',
											padding: '12px 16px',
											border: '2px solid #e5e7eb',
											borderRadius: '8px',
											fontSize: '16px',
											outline: 'none',
											transition: 'border-color 0.2s ease',
											boxSizing: 'border-box'
										}}
										onFocus={(e) => e.target.style.borderColor = '#2196F3'}
										onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
									/>
								</div>
								
								<div>
									<label style={{
										display: 'block',
										fontSize: '14px',
										fontWeight: '500',
										color: '#374151',
										marginBottom: '6px'
									}}>Status</label>
									<select 
										value={leadForm.status} 
										onChange={(e) => setLeadForm({ ...leadForm, status: e.target.value })}
										style={{
											width: '100%',
											padding: '12px 16px',
											border: '2px solid #e5e7eb',
											borderRadius: '8px',
											fontSize: '16px',
											outline: 'none',
											transition: 'border-color 0.2s ease',
											boxSizing: 'border-box',
											background: 'white'
										}}
										onFocus={(e) => e.target.style.borderColor = '#2196F3'}
										onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
									>
										<option>New</option>
										<option>Contacted</option>
										<option>Converted</option>
										<option>Lost</option>
									</select>
								</div>
								
								<div>
									<label style={{
										display: 'block',
										fontSize: '14px',
										fontWeight: '500',
										color: '#374151',
										marginBottom: '6px'
									}}>Value ($)</label>
									<input 
										type="number" 
										placeholder="Lead value" 
										value={leadForm.value} 
										onChange={(e) => setLeadForm({ ...leadForm, value: Number(e.target.value) })}
										style={{
											width: '100%',
											padding: '12px 16px',
											border: '2px solid #e5e7eb',
											borderRadius: '8px',
											fontSize: '16px',
											outline: 'none',
											transition: 'border-color 0.2s ease',
											boxSizing: 'border-box'
										}}
										onFocus={(e) => e.target.style.borderColor = '#2196F3'}
										onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
									/>
								</div>
							</div>
							
							<div style={{ marginBottom: '16px' }}>
								<label style={{
									display: 'block',
									fontSize: '14px',
									fontWeight: '500',
									color: '#374151',
									marginBottom: '6px'
								}}>Description</label>
								<textarea 
									placeholder="Lead description" 
									value={leadForm.description} 
									onChange={(e) => setLeadForm({ ...leadForm, description: e.target.value })}
									rows="3"
									style={{
										width: '100%',
										padding: '12px 16px',
										border: '2px solid #e5e7eb',
										borderRadius: '8px',
										fontSize: '16px',
										outline: 'none',
										transition: 'border-color 0.2s ease',
										boxSizing: 'border-box',
										resize: 'vertical'
									}}
									onFocus={(e) => e.target.style.borderColor = '#2196F3'}
									onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
								/>
							</div>
							
							<div style={{ display: 'flex', gap: '12px' }}>
								<button 
									type="submit"
									style={{
										padding: '12px 24px',
										background: editingLeadId ? 'linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)' : 'linear-gradient(135deg, #2196F3 0%, #0D47A1 100%)',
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
									{editingLeadId ? 'Update Lead' : 'Add Lead'}
								</button>
								{editingLeadId && (
									<button 
										type="button" 
										onClick={() => { setEditingLeadId(null); setLeadForm({ title: '', description: '', status: 'New', value: 0 }) }}
										style={{
											padding: '12px 24px',
											background: 'linear-gradient(135deg, #F44336 0%, #B71C1C 100%)',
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

					{/* Leads Table */}
					<div style={{ 
						background: 'white',
						borderRadius: '12px',
						overflow: 'hidden',
						boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
						border: '1px solid #e5e7eb'
					}}>
						<div style={{
							background: '#f9fafb',
							padding: '16px 20px',
							borderBottom: '1px solid #e5e7eb'
						}}>
							<h4 style={{
								fontSize: '16px',
								fontWeight: '600',
								color: '#1f2937',
								margin: 0
							}}>Leads ({leads.length})</h4>
						</div>
						
						<div style={{ overflowX: 'auto' }}>
							<table style={{ 
								width: '100%', 
								borderCollapse: 'collapse',
								fontSize: '14px'
							}}>
								<thead>
									<tr style={{ background: '#f9fafb' }}>
										<th style={{
											padding: '16px 20px',
											textAlign: 'left',
											fontWeight: '600',
											color: '#374151',
											borderBottom: '1px solid #e5e7eb'
										}}>Title</th>
										<th style={{
											padding: '16px 20px',
											textAlign: 'left',
											fontWeight: '600',
											color: '#374151',
											borderBottom: '1px solid #e5e7eb'
										}}>Status</th>
										<th style={{
											padding: '16px 20px',
											textAlign: 'left',
											fontWeight: '600',
											color: '#374151',
											borderBottom: '1px solid #e5e7eb'
										}}>Value</th>
										<th style={{
											padding: '16px 20px',
											textAlign: 'left',
											fontWeight: '600',
											color: '#374151',
											borderBottom: '1px solid #e5e7eb'
										}}>Actions</th>
									</tr>
								</thead>
								<tbody>
									{leads.map((l, index) => {
										const statusColors = getStatusColor(l.status)
										return (
											<tr key={l._id} style={{ 
												background: index % 2 === 0 ? 'white' : '#f9fafb',
												transition: 'background-color 0.2s ease'
											}}>
												<td style={{
													padding: '16px 20px',
													borderBottom: '1px solid #f3f4f6',
													fontWeight: '500',
													color: '#1f2937'
												}}>{l.title}</td>
												<td style={{
													padding: '16px 20px',
													borderBottom: '1px solid #f3f4f6'
												}}>
													<span style={{
														padding: '6px 12px',
														borderRadius: '20px',
														fontSize: '12px',
														fontWeight: '600',
														background: statusColors.bg,
														color: statusColors.text,
														border: `1px solid ${statusColors.border}`
													}}>
														{l.status}
													</span>
												</td>
												<td style={{
													padding: '16px 20px',
													borderBottom: '1px solid #f3f4f6',
													color: '#0D47A1',
													fontWeight: '600'
												}}>${l.value.toLocaleString()}</td>
												<td style={{
													padding: '16px 20px',
													borderBottom: '1px solid #f3f4f6'
												}}>
													<div style={{ display: 'flex', gap: '8px' }}>
														<button 
															onClick={() => editLead(l)}
															style={{
																padding: '6px 12px',
																background: '#2196F3',
																color: 'white',
																border: 'none',
																borderRadius: '6px',
																fontSize: '12px',
																fontWeight: '500',
																cursor: 'pointer',
																transition: 'background-color 0.2s ease'
															}}
															onMouseEnter={(e) => e.target.style.background = '#1976D2'}
															onMouseLeave={(e) => e.target.style.background = '#2196F3'}
														>
															Edit
														</button>
														<button 
															onClick={() => deleteLead(l._id)}
															style={{
																padding: '6px 12px',
																background: '#F44336',
																color: 'white',
																border: 'none',
																borderRadius: '6px',
																fontSize: '12px',
																fontWeight: '500',
																cursor: 'pointer',
																transition: 'background-color 0.2s ease'
															}}
															onMouseEnter={(e) => e.target.style.background = '#B71C1C'}
															onMouseLeave={(e) => e.target.style.background = '#F44336'}
														>
															Delete
														</button>
													</div>
												</td>
											</tr>
										)
									})}
									{leads.length === 0 && (
										<tr>
											<td colSpan="4" style={{
												padding: '40px',
												textAlign: 'center',
												color: '#6b7280',
												fontStyle: 'italic'
											}}>
												No leads found for this customer
											</td>
										</tr>
									)}
								</tbody>
							</table>
						</div>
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

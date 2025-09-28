import { useEffect, useState } from 'react'
import { Pie, Bar } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'
import api from '../lib/api'

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend)

export default function DashboardPage() {
	const [summary, setSummary] = useState({ byStatus: [], totals: { count: 0, totalValue: 0 } })
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		;(async () => {
			try {
				const { data } = await api.get('/reports/summary')
				setSummary(data)
			} finally {
				setLoading(false)
			}
		})()
	}, [])

	const labels = summary.byStatus.map((s) => s.status)
	const counts = summary.byStatus.map((s) => s.count)
	const values = summary.byStatus.map((s) => s.totalValue)

	return (
		<div style={{ 
			minHeight: '100vh',
			background: 'linear-gradient(135deg, #2196f3 0%, #1e88e5 100%)',
			padding: '32px 24px',
			fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
		}}>
			<div style={{ maxWidth: '1200px', margin: '0 auto' }}>
				{/* Header Section */}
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
						margin: '0 0 8px',
						textAlign: 'center'
					}}>Analytics Dashboard</h2>
					<p style={{
						color: '#6b7280',
						textAlign: 'center',
						fontSize: '16px',
						margin: 0
					}}>Real-time insights and performance metrics</p>
				</div>

				{/* Summary Cards */}
				<div style={{ 
					display: 'grid', 
					gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
					gap: '24px',
					marginBottom: '32px'
				}}>
					<div style={{ 
						background: 'linear-gradient(135deg, #42a5f5 0%, #1e88e5 100%)',
						borderRadius: '16px',
						padding: '24px',
						color: 'white',
						boxShadow: '0 10px 15px -3px rgba(30, 136, 229, 0.3)',
						position: 'relative',
						overflow: 'hidden'
					}}>
						<div style={{
							position: 'absolute',
							top: '-20px',
							right: '-20px',
							width: '80px',
							height: '80px',
							background: 'rgba(255, 255, 255, 0.1)',
							borderRadius: '50%'
						}}></div>
						<h3 style={{ 
							fontSize: '18px', 
							fontWeight: '600', 
							margin: '0 0 8px',
							opacity: 0.9
						}}>Total Leads</h3>
						<p style={{ 
							fontSize: '36px', 
							fontWeight: '700', 
							margin: 0,
							position: 'relative',
							zIndex: 1
						}}>{summary.totals.count}</p>
					</div>

					<div style={{ 
						background: 'linear-gradient(135deg, #64b5f6 0%, #1e88e5 100%)',
						borderRadius: '16px',
						padding: '24px',
						color: 'white',
						boxShadow: '0 10px 15px -3px rgba(30, 136, 229, 0.3)',
						position: 'relative',
						overflow: 'hidden'
					}}>
						<div style={{
							position: 'absolute',
							top: '-20px',
							right: '-20px',
							width: '80px',
							height: '80px',
							background: 'rgba(255, 255, 255, 0.1)',
							borderRadius: '50%'
						}}></div>
						<h3 style={{ 
							fontSize: '18px', 
							fontWeight: '600', 
							margin: '0 0 8px',
							opacity: 0.9
						}}>Total Value</h3>
						<p style={{ 
							fontSize: '36px', 
							fontWeight: '700', 
							margin: 0,
							position: 'relative',
							zIndex: 1
						}}>${summary.totals.totalValue.toLocaleString()}</p>
					</div>
				</div>

				{loading ? (
					<div style={{
						background: 'rgba(255, 255, 255, 0.95)',
						borderRadius: '20px',
						padding: '80px',
						textAlign: 'center',
						boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
						backdropFilter: 'blur(10px)'
					}}>
						<div style={{
							width: '40px',
							height: '40px',
							border: '4px solid #e5e7eb',
							borderTop: '4px solid #2196f3',
							borderRadius: '50%',
							animation: 'spin 1s linear infinite',
							margin: '0 auto 16px'
						}}></div>
						<p style={{ 
							color: '#6b7280', 
							fontSize: '18px',
							margin: 0
						}}>Loading analytics...</p>
					</div>
				) : (
					<div style={{ 
						display: 'grid', 
						gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', 
						gap: '32px' 
					}}>
						{/* Pie Chart */}
						<div style={{ 
							background: 'rgba(255, 255, 255, 0.95)',
							padding: '32px',
							borderRadius: '20px',
							boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
							backdropFilter: 'blur(10px)',
							border: '1px solid rgba(255, 255, 255, 0.2)'
						}}>
							<div style={{
								background: 'linear-gradient(135deg, #90caf9 0%, #42a5f5 100%)',
								padding: '16px 24px',
								borderRadius: '12px',
								marginBottom: '24px'
							}}>
								<h3 style={{
									fontSize: '20px',
									fontWeight: '700',
									color: '#1f2937',
									margin: 0,
									textAlign: 'center'
								}}>Leads Distribution by Status</h3>
							</div>
							<div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
								<Pie
									data={{
										labels,
										datasets: [
											{ 
												data: counts, 
												backgroundColor: [
													'#42a5f5', '#1e88e5', '#64b5f6', '#2196f3',
													'#1976d2', '#90caf9', '#64b5f6', '#1e88e5'
												],
												borderWidth: 0,
												hoverBorderWidth: 3,
												hoverBorderColor: '#ffffff'
											},
										],
									}}
									options={{
										maintainAspectRatio: false,
										plugins: {
											legend: {
												position: 'bottom',
												labels: {
													padding: 20,
													usePointStyle: true,
													font: {
														size: 12,
														weight: '500'
													}
												}
											}
										}
									}}
								/>
							</div>
						</div>

						{/* Bar Chart */}
						<div style={{ 
							background: 'rgba(255, 255, 255, 0.95)',
							padding: '32px',
							borderRadius: '20px',
							boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
							backdropFilter: 'blur(10px)',
							border: '1px solid rgba(255, 255, 255, 0.2)'
						}}>
							<div style={{
								background: 'linear-gradient(135deg, #64b5f6 0%, #1e88e5 100%)',
								padding: '16px 24px',
								borderRadius: '12px',
								marginBottom: '24px'
							}}>
								<h3 style={{
									fontSize: '20px',
									fontWeight: '700',
									color: '#1f2937',
									margin: 0,
									textAlign: 'center'
								}}>Revenue by Lead Status</h3>
							</div>
							<div style={{ height: '300px' }}>
								<Bar
									data={{
										labels,
										datasets: [
											{ 
												label: 'Revenue ($)', 
												data: values, 
												backgroundColor: [
													'rgba(66, 165, 245, 0.8)', 'rgba(30, 136, 229, 0.8)',
													'rgba(100, 181, 246, 0.8)', 'rgba(33, 150, 243, 0.8)',
													'rgba(25, 118, 210, 0.8)', 'rgba(144, 202, 249, 0.8)',
													'rgba(100, 181, 246, 0.8)', 'rgba(30, 136, 229, 0.8)'
												],
												borderColor: [
													'#42a5f5', '#1e88e5', '#64b5f6', '#2196f3',
													'#1976d2', '#90caf9', '#64b5f6', '#1e88e5'
												],
												borderWidth: 2,
												borderRadius: 8,
												borderSkipped: false,
											},
										],
									}}
									options={{
										maintainAspectRatio: false,
										responsive: true,
										plugins: {
											legend: {
												display: false
											}
										},
										scales: {
											y: {
												beginAtZero: true,
												grid: {
													color: 'rgba(0, 0, 0, 0.05)'
												},
												ticks: {
													font: {
														size: 12
													},
													callback: function(value) {
														return '$' + value.toLocaleString();
													}
												}
											},
											x: {
												grid: {
													display: false
												},
												ticks: {
													font: {
														size: 12,
														weight: '500'
													}
												}
											}
										}
									}}
								/>
							</div>
						</div>
					</div>
				)}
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

'use client'

import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts'
import { format } from 'date-fns'

interface HalvingData {
  date: string
  blockHeight: number
  preHalvingPrice: number
  postHalvingPrice: number
  cycleTopPrice: number
  cycleTopDate: string
  cycleCrashPrice: number
  cycleCrashDate: string
  preHalvingGain: number
  postHalvingGain: number
  cycleTotalGain: number
  crashDrawdown: number
}

const halvingEvents: HalvingData[] = [
  {
    date: '2012-11-28',
    blockHeight: 210000,
    preHalvingPrice: 2.01,
    postHalvingPrice: 12.35,
    cycleTopPrice: 1150,
    cycleTopDate: '2013-11-30',
    cycleCrashPrice: 200,
    cycleCrashDate: '2015-01-14',
    preHalvingGain: 514.4,
    postHalvingGain: 9211.7,
    cycleTotalGain: 57213.9,
    crashDrawdown: 82.6
  },
  {
    date: '2016-07-09',
    blockHeight: 420000,
    preHalvingPrice: 260,
    postHalvingPrice: 650,
    cycleTopPrice: 19800,
    cycleTopDate: '2017-12-17',
    cycleCrashPrice: 3200,
    cycleCrashDate: '2018-12-15',
    preHalvingGain: 150.0,
    postHalvingGain: 2946.2,
    cycleTotalGain: 7515.4,
    crashDrawdown: 83.8
  },
  {
    date: '2020-05-11',
    blockHeight: 630000,
    preHalvingPrice: 5000,
    postHalvingPrice: 8800,
    cycleTopPrice: 69000,
    cycleTopDate: '2021-11-10',
    cycleCrashPrice: 15500,
    cycleCrashDate: '2022-11-21',
    preHalvingGain: 76.0,
    postHalvingGain: 684.1,
    cycleTotalGain: 1280.0,
    crashDrawdown: 77.5
  },
  {
    date: '2024-04-20',
    blockHeight: 840000,
    preHalvingPrice: 42000,
    postHalvingPrice: 64000,
    cycleTopPrice: 0,
    cycleTopDate: 'TBD',
    cycleCrashPrice: 0,
    cycleCrashDate: 'TBD',
    preHalvingGain: 52.4,
    postHalvingGain: 0,
    cycleTotalGain: 0,
    crashDrawdown: 0
  }
]

const priceTimeline = [
  { date: '2010-07-01', price: 0.05, event: 'Start' },
  { date: '2011-06-01', price: 15, event: '' },
  { date: '2012-01-01', price: 5, event: '' },
  { date: '2012-11-28', price: 12.35, event: 'Halving 1' },
  { date: '2013-04-01', price: 130, event: '' },
  { date: '2013-11-30', price: 1150, event: 'Cycle Top 1' },
  { date: '2014-01-01', price: 750, event: '' },
  { date: '2015-01-14', price: 200, event: 'Crash 1' },
  { date: '2015-08-01', price: 280, event: '' },
  { date: '2016-07-09', price: 650, event: 'Halving 2' },
  { date: '2017-01-01', price: 1000, event: '' },
  { date: '2017-05-01', price: 1500, event: '' },
  { date: '2017-12-17', price: 19800, event: 'Cycle Top 2' },
  { date: '2018-02-01', price: 8500, event: '' },
  { date: '2018-12-15', price: 3200, event: 'Crash 2' },
  { date: '2019-06-01', price: 8500, event: '' },
  { date: '2020-03-01', price: 5000, event: '' },
  { date: '2020-05-11', price: 8800, event: 'Halving 3' },
  { date: '2020-12-01', price: 19500, event: '' },
  { date: '2021-04-01', price: 59000, event: '' },
  { date: '2021-11-10', price: 69000, event: 'Cycle Top 3' },
  { date: '2022-06-01', price: 30000, event: '' },
  { date: '2022-11-21', price: 15500, event: 'Crash 3' },
  { date: '2023-06-01', price: 28000, event: '' },
  { date: '2024-01-01', price: 42000, event: '' },
  { date: '2024-04-20', price: 64000, event: 'Halving 4' },
  { date: '2024-11-07', price: 75000, event: 'Current' }
]

export default function Home() {
  const [selectedCycle, setSelectedCycle] = useState<number | null>(null)

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto', background: '#0a0e27', minHeight: '100vh', color: '#fff' }}>
      <header style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5em', marginBottom: '10px', color: '#00d4ff' }}>Bitcoin Halving Cycle Analysis</h1>
        <p style={{ fontSize: '1.1em', color: '#8892b0' }}>Historical backtest of BTC price behavior around halving events</p>
      </header>

      <div style={{ background: '#151935', padding: '20px', borderRadius: '12px', marginBottom: '30px' }}>
        <h2 style={{ fontSize: '1.8em', marginBottom: '20px', color: '#00d4ff' }}>Price History with Halvings</h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={priceTimeline}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3561" />
            <XAxis
              dataKey="date"
              stroke="#8892b0"
              tick={{ fill: '#8892b0' }}
              tickFormatter={(date) => new Date(date).getFullYear().toString()}
            />
            <YAxis
              scale="log"
              domain={[0.01, 100000]}
              stroke="#8892b0"
              tick={{ fill: '#8892b0' }}
              tickFormatter={(value) => `$${value.toLocaleString()}`}
            />
            <Tooltip
              contentStyle={{ background: '#1e2139', border: '1px solid #00d4ff', borderRadius: '8px', color: '#fff' }}
              labelStyle={{ color: '#00d4ff' }}
              formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Price']}
            />
            <Legend wrapperStyle={{ color: '#8892b0' }} />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#00d4ff"
              strokeWidth={2}
              dot={(props: any) => {
                const { cx, cy, payload } = props
                if (payload.event.includes('Halving')) {
                  return <circle cx={cx} cy={cy} r={6} fill="#ffd700" stroke="#fff" strokeWidth={2} />
                } else if (payload.event.includes('Top')) {
                  return <circle cx={cx} cy={cy} r={6} fill="#00ff00" stroke="#fff" strokeWidth={2} />
                } else if (payload.event.includes('Crash')) {
                  return <circle cx={cx} cy={cy} r={6} fill="#ff0000" stroke="#fff" strokeWidth={2} />
                }
                return <circle cx={cx} cy={cy} r={2} fill="#00d4ff" />
              }}
            />
          </LineChart>
        </ResponsiveContainer>
        <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'center', gap: '30px', fontSize: '0.9em' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffd700', border: '2px solid #fff' }}></div>
            <span>Halving Event</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#00ff00', border: '2px solid #fff' }}></div>
            <span>Cycle Top</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff0000', border: '2px solid #fff' }}></div>
            <span>Crash Bottom</span>
          </div>
        </div>
      </div>

      <div style={{ background: '#151935', padding: '20px', borderRadius: '12px', marginBottom: '30px' }}>
        <h2 style={{ fontSize: '1.8em', marginBottom: '20px', color: '#00d4ff' }}>Halving Cycle Data</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95em' }}>
            <thead>
              <tr style={{ background: '#1e2139', borderBottom: '2px solid #00d4ff' }}>
                <th style={{ padding: '12px', textAlign: 'left', color: '#00d4ff' }}>Cycle</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#00d4ff' }}>Halving Date</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Block</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Pre-Halving Price</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Post-Halving Price</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Cycle Top</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Top Date</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Crash Bottom</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Crash Date</th>
              </tr>
            </thead>
            <tbody>
              {halvingEvents.map((cycle, idx) => (
                <tr
                  key={idx}
                  style={{
                    borderBottom: '1px solid #2d3561',
                    background: selectedCycle === idx ? '#1e2139' : 'transparent',
                    cursor: 'pointer'
                  }}
                  onClick={() => setSelectedCycle(idx)}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#1e2139'}
                  onMouseLeave={(e) => e.currentTarget.style.background = selectedCycle === idx ? '#1e2139' : 'transparent'}
                >
                  <td style={{ padding: '12px' }}>Cycle {idx + 1}</td>
                  <td style={{ padding: '12px' }}>{cycle.date}</td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>{cycle.blockHeight.toLocaleString()}</td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>${cycle.preHalvingPrice.toLocaleString()}</td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>${cycle.postHalvingPrice.toLocaleString()}</td>
                  <td style={{ padding: '12px', textAlign: 'right', color: '#00ff00' }}>
                    {cycle.cycleTopPrice > 0 ? `$${cycle.cycleTopPrice.toLocaleString()}` : 'TBD'}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>{cycle.cycleTopDate}</td>
                  <td style={{ padding: '12px', textAlign: 'right', color: '#ff0000' }}>
                    {cycle.cycleCrashPrice > 0 ? `$${cycle.cycleCrashPrice.toLocaleString()}` : 'TBD'}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>{cycle.cycleCrashDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ background: '#151935', padding: '20px', borderRadius: '12px', marginBottom: '30px' }}>
        <h2 style={{ fontSize: '1.8em', marginBottom: '20px', color: '#00d4ff' }}>Performance Analysis</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95em' }}>
            <thead>
              <tr style={{ background: '#1e2139', borderBottom: '2px solid #00d4ff' }}>
                <th style={{ padding: '12px', textAlign: 'left', color: '#00d4ff' }}>Cycle</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Pre-Halving Gain %</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Post-Halving Gain %</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Cycle Total Gain %</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Crash Drawdown %</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Days to Top</th>
                <th style={{ padding: '12px', textAlign: 'right', color: '#00d4ff' }}>Days Top to Crash</th>
              </tr>
            </thead>
            <tbody>
              {halvingEvents.map((cycle, idx) => {
                const daysToTop = cycle.cycleTopDate !== 'TBD'
                  ? Math.floor((new Date(cycle.cycleTopDate).getTime() - new Date(cycle.date).getTime()) / (1000 * 60 * 60 * 24))
                  : null
                const daysToCrash = cycle.cycleCrashDate !== 'TBD' && cycle.cycleTopDate !== 'TBD'
                  ? Math.floor((new Date(cycle.cycleCrashDate).getTime() - new Date(cycle.cycleTopDate).getTime()) / (1000 * 60 * 60 * 24))
                  : null

                return (
                  <tr
                    key={idx}
                    style={{
                      borderBottom: '1px solid #2d3561',
                      background: selectedCycle === idx ? '#1e2139' : 'transparent'
                    }}
                  >
                    <td style={{ padding: '12px' }}>Cycle {idx + 1}</td>
                    <td style={{ padding: '12px', textAlign: 'right', color: '#64ffda' }}>
                      {cycle.preHalvingGain > 0 ? `+${cycle.preHalvingGain.toFixed(1)}%` : 'N/A'}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', color: '#64ffda' }}>
                      {cycle.postHalvingGain > 0 ? `+${cycle.postHalvingGain.toFixed(1)}%` : 'N/A'}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', color: '#64ffda', fontWeight: 'bold' }}>
                      {cycle.cycleTotalGain > 0 ? `+${cycle.cycleTotalGain.toFixed(1)}%` : 'In Progress'}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', color: '#ff6b6b' }}>
                      {cycle.crashDrawdown > 0 ? `-${cycle.crashDrawdown.toFixed(1)}%` : 'N/A'}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      {daysToTop ? `${daysToTop} days` : 'TBD'}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      {daysToCrash ? `${daysToCrash} days` : 'TBD'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ background: '#151935', padding: '20px', borderRadius: '12px' }}>
          <h3 style={{ color: '#00d4ff', marginBottom: '15px' }}>Key Findings: Pre-Halving</h3>
          <ul style={{ lineHeight: '1.8', color: '#8892b0' }}>
            <li><strong style={{ color: '#64ffda' }}>Cycle 1:</strong> +514.4% gain (from $2.01 to $12.35)</li>
            <li><strong style={{ color: '#64ffda' }}>Cycle 2:</strong> +150.0% gain (from $260 to $650)</li>
            <li><strong style={{ color: '#64ffda' }}>Cycle 3:</strong> +76.0% gain (from $5,000 to $8,800)</li>
            <li><strong style={{ color: '#64ffda' }}>Cycle 4:</strong> +52.4% gain (from $42,000 to $64,000)</li>
            <li style={{ marginTop: '10px', color: '#fff' }}><strong>Pattern:</strong> Diminishing returns each cycle</li>
          </ul>
        </div>

        <div style={{ background: '#151935', padding: '20px', borderRadius: '12px' }}>
          <h3 style={{ color: '#00d4ff', marginBottom: '15px' }}>Key Findings: Post-Halving</h3>
          <ul style={{ lineHeight: '1.8', color: '#8892b0' }}>
            <li><strong style={{ color: '#64ffda' }}>Cycle 1:</strong> +9,211.7% to top ($1,150)</li>
            <li><strong style={{ color: '#64ffda' }}>Cycle 2:</strong> +2,946.2% to top ($19,800)</li>
            <li><strong style={{ color: '#64ffda' }}>Cycle 3:</strong> +684.1% to top ($69,000)</li>
            <li><strong style={{ color: '#64ffda' }}>Cycle 4:</strong> In progress (currently ~$75,000)</li>
            <li style={{ marginTop: '10px', color: '#fff' }}><strong>Pattern:</strong> Returns diminishing but still substantial</li>
          </ul>
        </div>

        <div style={{ background: '#151935', padding: '20px', borderRadius: '12px' }}>
          <h3 style={{ color: '#00d4ff', marginBottom: '15px' }}>Crash Analysis</h3>
          <ul style={{ lineHeight: '1.8', color: '#8892b0' }}>
            <li><strong style={{ color: '#ff6b6b' }}>Cycle 1:</strong> -82.6% drawdown (to $200)</li>
            <li><strong style={{ color: '#ff6b6b' }}>Cycle 2:</strong> -83.8% drawdown (to $3,200)</li>
            <li><strong style={{ color: '#ff6b6b' }}>Cycle 3:</strong> -77.5% drawdown (to $15,500)</li>
            <li style={{ marginTop: '10px', color: '#fff' }}><strong>Pattern:</strong> Consistent 77-84% crashes</li>
            <li style={{ color: '#fff' }}>Crash occurs 13-18 months after cycle top</li>
          </ul>
        </div>
      </div>

      <div style={{ background: '#151935', padding: '20px', borderRadius: '12px', marginBottom: '30px' }}>
        <h3 style={{ color: '#00d4ff', marginBottom: '15px' }}>Timeline Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', color: '#8892b0' }}>
          <div>
            <strong style={{ color: '#ffd700' }}>Cycle 1 (2012)</strong>
            <p>Halving: Nov 28, 2012 → Top: Nov 30, 2013 (367 days) → Crash: Jan 14, 2015 (410 days)</p>
          </div>
          <div>
            <strong style={{ color: '#ffd700' }}>Cycle 2 (2016)</strong>
            <p>Halving: Jul 9, 2016 → Top: Dec 17, 2017 (526 days) → Crash: Dec 15, 2018 (363 days)</p>
          </div>
          <div>
            <strong style={{ color: '#ffd700' }}>Cycle 3 (2020)</strong>
            <p>Halving: May 11, 2020 → Top: Nov 10, 2021 (548 days) → Crash: Nov 21, 2022 (376 days)</p>
          </div>
          <div>
            <strong style={{ color: '#ffd700' }}>Cycle 4 (2024)</strong>
            <p>Halving: Apr 20, 2024 → Top: TBD → Crash: TBD</p>
          </div>
        </div>
      </div>

      <div style={{ background: '#1e2139', padding: '20px', borderRadius: '12px', border: '2px solid #00d4ff' }}>
        <h3 style={{ color: '#00d4ff', marginBottom: '15px' }}>Backtest Conclusions</h3>
        <div style={{ lineHeight: '1.8', color: '#fff' }}>
          <p><strong>1. Halving Impact:</strong> Price typically rallies into halvings with diminishing percentage gains each cycle (514% → 150% → 76% → 52%).</p>
          <p><strong>2. Post-Halving Bull Run:</strong> The major gains occur 12-18 months after halving, with cycle tops appearing around 367-548 days post-halving.</p>
          <p><strong>3. Diminishing Returns:</strong> Each cycle shows lower percentage gains (57,213% → 7,515% → 1,280%), suggesting market maturation.</p>
          <p><strong>4. Consistent Crashes:</strong> Bear markets consistently see 77-84% drawdowns from cycle tops, regardless of absolute price levels.</p>
          <p><strong>5. Timing Pattern:</strong> Top occurs ~18 months after halving, followed by crash ~12-14 months later.</p>
          <p style={{ marginTop: '15px', color: '#64ffda' }}><strong>Current Cycle (2024):</strong> Halving occurred April 20, 2024. Historical patterns suggest potential top in Q4 2025, with the next bear market potentially bottoming in late 2026/early 2027.</p>
        </div>
      </div>

      <footer style={{ marginTop: '40px', textAlign: 'center', color: '#8892b0', fontSize: '0.9em' }}>
        <p>Data sourced from historical Bitcoin price data and blockchain halving events</p>
        <p>Analysis based on CoinGlass-style charting methodology</p>
      </footer>
    </div>
  )
}

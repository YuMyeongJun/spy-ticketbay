import React, { useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import { useStore } from 'zustand';
import { useDashboardViewModel } from './DashboardViewModel';
import { useTicketQuery } from '../../../hooks/client/ticket/useTicketQuery';
import { useTicketSchema } from './useTicketSchema';
import dayjs from 'dayjs';

export const DashboardComponent = () => {
  const { store } = useDashboardViewModel();
  const { data: ticketsData, isLoading } = useTicketQuery();
  const { setTickets, tickets } = useStore(store, (state) => state);
  const schema = useTicketSchema();

  useEffect(() => {
    if (ticketsData) {
      // Validate data just for demonstration of schema usage
      const validTickets = ticketsData.filter(t => {
        const result = schema.safeParse(t);
        return result.success;
      });
      setTickets(validTickets);
    }
  }, [ticketsData, setTickets, schema]);

  // Chart Configuration
  const chartOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: [
      {
        type: 'category',
        data: tickets.map((_, i) => i + 1), // Just index for now
        axisTick: { alignWithLabel: true },
        axisLabel: { color: '#94a3b8' }
      }
    ],
    yAxis: [
      {
        type: 'value',
        axisLabel: { color: '#94a3b8' },
        splitLine: { lineStyle: { color: '#334155' } }
      }
    ],
    series: [
      {
        name: 'Price',
        type: 'bar',
        barWidth: '60%',
        data: tickets.map(t => parseInt(t.price.replace(/[^0-9]/g, ""))),
        itemStyle: {
          color: (params: any) => {
            return params.value > 300000 ? '#ef4444' : '#3b82f6';
          }
        }
      }
    ]
  };

  return (
    <div className="container mx-auto p-8 min-h-screen">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Ticketbay Monitor
          </h1>
          <p className="text-slate-400 mt-2 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            Real-time Monitoring Active
          </p>
        </div>
        <div className="text-right">
          <p className="text-slate-500 text-sm">Last Updated: {dayjs().format('HH:mm:ss')}</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-md rounded-xl p-6 border border-slate-700 shadow-xl">
          <h2 className="text-xl font-semibold mb-4 text-slate-200">Price Trends</h2>
          <div className="h-[400px]">
            {isLoading && tickets.length === 0 ? (
                 <div className="flex h-full items-center justify-center text-slate-500">Loading chart...</div>
            ) : (
                <ReactECharts option={chartOption} style={{ height: '100%', width: '100%' }} theme="dark" opts={{ renderer: 'svg' }} />
            )}
          </div>
        </div>

        {/* List Section */}
        <div className="bg-slate-800/50 backdrop-blur-md rounded-xl p-6 border border-slate-700 shadow-xl overflow-hidden flex flex-col h-[500px]">
          <h2 className="text-xl font-semibold mb-4 text-slate-200">Recent Detections ({tickets.length})</h2>
          <div className="overflow-y-auto flex-1 pr-2 space-y-3 custom-scrollbar">
            {tickets.map((ticket, idx) => {
                 const price = parseInt(ticket.price.replace(/[^0-9]/g, ""));
                 const isHigh = price >= 300000;
                 return (
                    <div key={idx} className="group p-4 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-all border border-slate-700/50 hover:border-blue-500/30">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="font-medium text-slate-200 line-clamp-1 group-hover:text-blue-400 transition-colors">{ticket.title}</h3>
                            <span className={`text-xs px-2 py-1 rounded-full font-mono ${isHigh ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                {isHigh ? 'HIGH' : 'NORMAL'}
                            </span>
                        </div>
                        <div className="flex justify-between items-end">
                            <p className="text-2xl font-bold tracking-tight text-white">{price.toLocaleString()} <span className="text-xs text-slate-500 font-normal">KRW</span></p>
                            <a href={ticket.link} target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:text-blue-300 hover:underline">
                                View Details ->
                            </a>
                        </div>
                    </div>
                 );
            })}
            {tickets.length === 0 && (
                <p className="text-center text-slate-500 mt-10">No tickets detected yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

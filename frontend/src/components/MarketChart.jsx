import { createChart, ColorType } from 'lightweight-charts';
import React, { useEffect, useRef, useState } from 'react';
import api from '../api/client';

const MarketChart = ({ symbol }) => {
    const chartContainerRef = useRef();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!symbol) return;

        const chart = createChart(chartContainerRef.current, {
            layout: {
                background: { type: ColorType.Solid, color: 'transparent' },
                textColor: '#94a3b8',
            },
            grid: {
                vertLines: { color: '#1e293b' },
                horzLines: { color: '#1e293b' },
            },
            width: chartContainerRef.current.clientWidth,
            height: 300,
        });

        const candlestickSeries = chart.addCandlestickSeries({
            upColor: '#10b981',
            downColor: '#ef4444',
            borderVisible: false,
            wickUpColor: '#10b981',
            wickDownColor: '#ef4444',
        });

        const fetchData = async () => {
            try {
                // setLoading(true); // Don't show loader on every update
                console.log(`MarketChart: Fetching candles for ${symbol}...`);
                const res = await api.get(`/market/candles/${symbol}`);
                console.log(`MarketChart: Received ${res.data.length} candles`);
                const formattedData = res.data.map((c) => ({
                    time: new Date(c.timestamp).getTime() / 1000,
                    open: c.open,
                    high: c.high,
                    low: c.low,
                    close: c.close,
                }));
                candlestickSeries.setData(formattedData);
                // Only fit content on first load
                if (loading) {
                    chart.timeScale().fitContent();
                    setLoading(false);
                }
            } catch (err) {
                console.error('Failed to fetch candles:', err);
                setLoading(false);
            }
        };

        fetchData();

        const interval = setInterval(fetchData, 10000); // Polling faster for responsiveness

        const resizeObserver = new ResizeObserver((entries) => {
            const { width, height } = entries[0].contentRect;
            chart.applyOptions({ width, height });
        });

        resizeObserver.observe(chartContainerRef.current);

        return () => {
            resizeObserver.disconnect();
            chart.remove();
            clearInterval(interval);
        };
    }, [symbol]);

    return (
        <div className="relative w-full rounded-2xl border border-slate-800 bg-slate-900/60 p-2">
            {loading && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/20 backdrop-blur-[1px]">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
                </div>
            )}
            <div className="mb-2 px-2 pt-1 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {symbol} · 1m Chart
                </span>
            </div>
            <div ref={chartContainerRef} className="w-full" style={{ minHeight: '300px' }} />
        </div>
    );
};

export default MarketChart;

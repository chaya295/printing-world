import { useEffect, useState } from 'react';
import { useAuth } from '../tools/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import requests from '../tools/requests';
import styles from './Dashboard.module.css';

const CATEGORY_LABELS = {
    invitationsWedding: 'חתונה',
    invitationsBarMizva: 'בר מצווה',
    invitationsBatMizva: 'בת מצווה',
    Bircon: 'ברכונים',
    Mizmor: 'מזמור',
    branding: 'מיתוג',
    eatingPage: 'דף אכיל',
    transparents: 'שקף',
    EngagementAnnouncements: 'מאורסים',
};

const COLORS = ['#3B5D98', '#96BB4C', '#EDE52C', '#E2322D', '#b4875a', '#6c8ebf', '#82ca9d'];

export default function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);

    useEffect(() => {
        if (!user || user.role !== 'admin') { navigate('/'); return; }
        requests.get('shoppingCart/dashboardStats').then(setStats).catch(console.error);
    }, [user]);

    if (!stats) return <div className={styles.loading}>טוען נתונים...</div>;

    const revenueData = stats.revenueByCategory.map(r => ({
        name: CATEGORY_LABELS[r.category] || r.category,
        הכנסות: Number(r.total).toFixed(2)
    }));

    const statusData = [
        { name: 'ממתינות לביצוע', value: Number(stats.ordersByStatus.pending) },
        { name: 'הושלמו', value: Number(stats.ordersByStatus.completed) },
        { name: 'לא שולמו', value: Number(stats.ordersByStatus.unpaid) },
    ].filter(d => d.value > 0);

    const topData = stats.topProducts.map(p => ({
        name: `${CATEGORY_LABELS[p.category] || p.category}${p.type ? ' / ' + p.type : ''}`,
        כמות: Number(p.totalQty)
    }));

    const totalRevenue = stats.revenueByCategory.reduce((s, r) => s + Number(r.total), 0);
    const totalOrders = Number(stats.ordersByStatus.pending) + Number(stats.ordersByStatus.completed) + Number(stats.ordersByStatus.unpaid);

    return (
        <div className={styles.dashboard}>
            <h1 className={styles.title}>📊 דשבורד ניהול</h1>

            <div className={styles.kpiRow}>
                <div className={styles.kpi}>
                    <span className={styles.kpiValue}>₪{totalRevenue.toFixed(2)}</span>
                    <span className={styles.kpiLabel}>סה"כ הכנסות</span>
                </div>
                <div className={styles.kpi}>
                    <span className={styles.kpiValue}>{totalOrders}</span>
                    <span className={styles.kpiLabel}>סה"כ הזמנות</span>
                </div>
                <div className={styles.kpi}>
                    <span className={styles.kpiValue}>{stats.ordersByStatus.pending}</span>
                    <span className={styles.kpiLabel}>ממתינות לביצוע</span>
                </div>
                <div className={styles.kpi}>
                    <span className={styles.kpiValue}>{stats.ordersByStatus.completed}</span>
                    <span className={styles.kpiLabel}>הושלמו</span>
                </div>
            </div>

            <div className={styles.chartsRow}>
                <div className={styles.chartCard}>
                    <h2>הכנסות לפי קטגוריה</h2>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={revenueData} margin={{ top: 10, right: 10, left: 10, bottom: 60 }}>
                            <XAxis dataKey="name" angle={-35} textAnchor="end" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip formatter={v => `₪${v}`} />
                            <Bar dataKey="הכנסות" fill="#3B5D98" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className={styles.chartCard}>
                    <h2>סטטוס הזמנות</h2>
                    {statusData.length === 0
                        ? <p className={styles.noData}>אין נתונים עדיין</p>
                        : <ResponsiveContainer width="100%" height={260}>
                            <PieChart>
                                <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                                    {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                                </Pie>
                                <Legend />
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    }
                </div>
            </div>

            <div className={styles.chartCard}>
                <h2>מוצרים פופולריים (Top 5)</h2>
                {topData.length === 0
                    ? <p className={styles.noData}>אין נתונים עדיין</p>
                    : <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={topData} layout="vertical" margin={{ left: 30, right: 20 }}>
                            <XAxis type="number" tick={{ fontSize: 12 }} />
                            <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Bar dataKey="כמות" fill="#96BB4C" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                }
            </div>
        </div>
    );
}

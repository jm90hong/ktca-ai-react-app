import axios from 'axios';
import { useEffect, useState } from 'react';


export default function TodoPage() {

    //과제 const [todo, setTodo] = useState(null);, axios.get -> 이부분을 useTodoStore에서 작성.
    const [todo, setTodo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const init = async () => {
        try {
            setLoading(true);
            setError('');
            const response = await axios.get('https://jsonplaceholder.typicode.com/todos/100');
            const data = response.data;
            setTodo(data);
        } catch (e) {
            setError('데이터를 불러오는 중 문제가 발생했어요.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        init();
    }, []);

    return (
        <div style={styles.page}>
            <div style={styles.container}>
                <div style={styles.headerRow}>
                    <h1 style={styles.title}>Todo 상세</h1>
                    <button onClick={init} style={styles.refreshBtn} aria-label="다시 불러오기">
                        새로고침
                    </button>
                </div>

                <div style={styles.card}>
                    {loading && (
                        <div>
                            <div style={styles.skeletonTitle} />
                            <div style={styles.skeletonRow} />
                            <div style={styles.skeletonRow} />
                            <div style={styles.skeletonRowShort} />
                        </div>
                    )}

                    {!loading && error && (
                        <div style={styles.errorBox}>{error}</div>
                    )}

                    {!loading && !error && todo && (
                        <div>
                            <div style={styles.badgeRow}>
                                <span style={{
                                    ...styles.badge,
                                    ...(todo.completed ? styles.badgeSuccess : styles.badgeWarn)
                                }}>
                                    {todo.completed ? '완료됨' : '미완료'}
                                </span>
                                <span style={styles.chip}>ID #{todo.id}</span>
                                <span style={styles.chip}>User #{todo.userId}</span>
                            </div>

                            <div style={styles.content}>
                                <div style={styles.label}>제목</div>
                                <div style={styles.value}>{todo.title}</div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f6f8fc 0%, #eef1f7 100%)',
        padding: '40px 16px'
    },
    container: {
        maxWidth: 720,
        margin: '0 auto'
    },
    headerRow: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16
    },
    title: {
        margin: 0,
        fontSize: 28,
        fontWeight: 700,
        color: '#0f172a'
    },
    refreshBtn: {
        border: '1px solid #e2e8f0',
        background: '#ffffff',
        color: '#0f172a',
        borderRadius: 10,
        padding: '8px 14px',
        cursor: 'pointer',
        boxShadow: '0 1px 2px rgba(16,24,40,0.05)',
        transition: 'all .2s ease',
    },
    card: {
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        boxShadow: '0 10px 30px rgba(2, 6, 23, 0.08)',
        borderRadius: 16,
        padding: 24
    },
    badgeRow: {
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        marginBottom: 16
    },
    badge: {
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: 0.2,
        padding: '6px 10px',
        borderRadius: 999,
        display: 'inline-block'
    },
    badgeSuccess: {
        background: 'rgba(16,185,129,0.12)',
        color: '#059669',
        border: '1px solid rgba(16,185,129,0.3)'
    },
    badgeWarn: {
        background: 'rgba(251,191,36,0.12)',
        color: '#b45309',
        border: '1px solid rgba(251,191,36,0.3)'
    },
    chip: {
        fontSize: 12,
        color: '#475569',
        background: '#f1f5f9',
        border: '1px solid #e2e8f0',
        padding: '6px 10px',
        borderRadius: 999
    },
    content: {
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: 12,
        padding: 16
    },
    label: {
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: 0.3,
        color: '#64748b',
        marginBottom: 6
    },
    value: {
        fontSize: 16,
        color: '#0f172a',
        lineHeight: 1.6
    },
    errorBox: {
        background: 'rgba(239,68,68,0.08)',
        color: '#b91c1c',
        border: '1px solid rgba(239,68,68,0.25)',
        borderRadius: 12,
        padding: 14
    },
    skeletonTitle: {
        height: 20,
        width: '60%',
        borderRadius: 8,
        background: 'linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 37%, #f1f5f9 63%)',
        backgroundSize: '400% 100%',
        animation: 'shimmer 1.4s ease infinite',
        marginBottom: 12
    },
    skeletonRow: {
        height: 14,
        width: '100%',
        borderRadius: 8,
        background: 'linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 37%, #f1f5f9 63%)',
        backgroundSize: '400% 100%',
        animation: 'shimmer 1.4s ease infinite',
        marginBottom: 10
    },
    skeletonRowShort: {
        height: 14,
        width: '40%',
        borderRadius: 8,
        background: 'linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 37%, #f1f5f9 63%)',
        backgroundSize: '400% 100%',
        animation: 'shimmer 1.4s ease infinite'
    }
};

// 키프레임을 인라인으로 넣을 수 없어, 전역 스타일시트에 아래를 추가하면 더욱 자연스러운 스켈레톤 애니메이션이 됩니다.
// @keyframes shimmer { 0% { background-position: 100% 0 } 100% { background-position: 0 0 } }
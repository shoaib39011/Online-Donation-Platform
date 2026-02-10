import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Globe, Users, DollarSign, ArrowRight, Star, ShieldCheck, Share2, LogIn, UserPlus, History, X, GraduationCap, Home, Activity, Utensils, Gift, CheckCircle, HandHeart } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:5000';

const categories = [
    { id: 'education', name: 'Education', icon: <GraduationCap size={18} /> },
    { id: 'accommodation', name: 'Accommodation', icon: <Home size={18} /> },
    { id: 'health', name: 'Health Care', icon: <Activity size={18} /> },
    { id: 'food', name: 'Food Support', icon: <Utensils size={18} /> },
    { id: 'charity', name: 'Charity', icon: <Gift size={18} /> },
];

const campaigns = [
    { id: 1, title: "EduScholar: Rural Schools India", category: "education", goal: 500000, raised: 325000, image: "https://images.unsplash.com/photo-1497633272928-10e3d81f5a55", isPremium: true },
    { id: 6, title: "Digital Literacy: Village Youth", category: "education", goal: 150000, raised: 45000, image: "https://images.unsplash.com/photo-1509062522246-3755977927d7", isPremium: false },
    { id: 2, title: "HealthyHeart: Medical Mission", category: "health", goal: 250000, raised: 189000, image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d", isPremium: false },
    { id: 3, title: "ShelterSafe: Rural Housing", category: "accommodation", goal: 1500000, raised: 420000, image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233", isPremium: true },
    { id: 4, title: "FullPlate: Hunger Zero Mission", category: "food", goal: 100000, raised: 85000, image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c", isPremium: false },
    { id: 5, title: "EmpowerLife: Skill Center", category: "charity", goal: 300000, raised: 120000, image: "https://images.unsplash.com/photo-1454165833767-027508496bfa", isPremium: true }
];

const quotes = [
    "No one has ever become poor by giving. - Anne Frank",
    "Helping hands are better than praying lips. - Mother Teresa",
    "We make a life by what we give. - Winston Churchill",
    "Every small contribution creates a big ripple of change."
];

function BoomEffect({ active, x, y }) {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        if (active) {
            const newParticles = Array.from({ length: 40 }).map((_, i) => ({
                id: Date.now() + i,
                tx: (Math.random() - 0.5) * 600,
                ty: (Math.random() - 0.5) * 600,
                color: ['#3b82f6', '#10b981', '#fbbf24', '#f472b6'][Math.floor(Math.random() * 4)],
                size: 5 + Math.random() * 10,
                delay: Math.random() * 0.1
            }));
            setParticles(newParticles);
            setTimeout(() => setParticles([]), 1000);
        }
    }, [active]);

    return (
        <div style={{ position: 'fixed', left: x, top: y, pointerEvents: 'none', zIndex: 3000 }}>
            {particles.map(p => (
                <div key={p.id} className="boom-particle" style={{
                    width: p.size, height: p.size, borderRadius: '50%',
                    backgroundColor: p.color,
                    animation: `boom 1s forwards cubic-bezier(0.1, 0.8, 0.3, 1)`,
                    '--tx': `${p.tx}px`, '--ty': `${p.ty}px`
                }} />
            ))}
        </div>
    );
}

function RisingHearts({ x, y }) {
    const [hearts, setHearts] = useState([]);
    useEffect(() => {
        if (x && y) {
            const newHearts = Array.from({ length: 15 }).map((_, i) => ({
                id: Date.now() + i,
                left: x + (Math.random() * 60 - 30),
                top: y,
                size: 20 + Math.random() * 20,
                delay: Math.random() * 0.5,
                duration: 1.5 + Math.random() * 1.5,
            }));
            setHearts(newHearts);
            setTimeout(() => setHearts([]), 3000);
        }
    }, [x, y]);

    return (
        <div className="rising-particles">
            {hearts.map(h => (
                <div key={h.id} className="particle" style={{ left: h.left, top: h.top, fontSize: `${h.size}px`, animationDelay: `${h.delay}s`, animationDuration: `${h.duration}s` }}>
                    ❤️
                </div>
            ))}
        </div>
    );
}

function App() {
    const [activeQuote, setActiveQuote] = useState(0);
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    const [showAuth, setShowAuth] = useState(false);
    const [authMode, setAuthMode] = useState('login');
    const [history, setHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);
    const [filter, setFilter] = useState('all');

    // Modals
    const [showInputModal, setShowInputModal] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [selectedCampaign, setSelectedCampaign] = useState(null);
    const [donationAmount, setDonationAmount] = useState('500');

    // Effects
    const [clickPos, setClickPos] = useState({ x: 0, y: 0 });
    const [showBoom, setShowBoom] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveQuote((prev) => (prev + 1) % quotes.length);
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    const fetchHistory = useCallback(async () => {
        try {
            const res = await axios.get(`${API_URL}/api/history`);
            setHistory(res.data);
        } catch (e) { console.error(e); }
    }, []);

    const handleAuth = async (e) => {
        e.preventDefault();
        try {
            const endpoint = authMode === 'login' ? '/api/login' : '/api/signup';
            const data = authMode === 'login' ? { email: e.target.email.value, password: e.target.password.value } : {
                name: e.target.name.value, email: e.target.email.value, password: e.target.password.value
            };
            const res = await axios.post(`${API_URL}${endpoint}`, data);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            setUser(res.data.user);
            setShowAuth(false);
        } catch (e) { alert("Auth failed"); }
    };

    const openDonationInput = (campaign) => {
        if (!user) { setShowAuth(true); return; }
        setSelectedCampaign(campaign);
        setShowInputModal(true);
    };

    const processDonation = async (e) => {
        e.preventDefault();
        const rect = e.target.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top;
        setClickPos({ x, y });

        try {
            await axios.post(`${API_URL}/api/donate`, {
                amount: parseInt(donationAmount),
                campaign: selectedCampaign.title,
                userId: user.email,
                userName: user.name
            });
            setShowInputModal(false);
            setShowBoom(true);
            setTimeout(() => setShowBoom(false), 1000);
            setShowSuccess(true);
            fetchHistory();
        } catch (e) { alert("Failed"); }
    };

    const filteredCampaigns = filter === 'all' ? campaigns : campaigns.filter(c => c.category === filter);

    return (
        <div className="app-container">
            <AnimatePresence>
                {showBoom && <BoomEffect active={true} x={clickPos.x} y={clickPos.y} />}
            </AnimatePresence>
            <RisingHearts x={showSuccess ? clickPos.x : 0} y={showSuccess ? clickPos.y : 0} />

            <div className="bg-blob blob-1"></div>
            <div className="bg-blob blob-2"></div>

            <nav>
                <div className="logo" onClick={() => setFilter('all')} style={{ cursor: 'pointer' }}>HOPE SHARE</div>
                <div className="nav-links">
                    {categories.slice(0, 4).map(cat => (
                        <a key={cat.id} href="#" onClick={(e) => { e.preventDefault(); setFilter(cat.id); }} style={{ color: filter === cat.id ? 'var(--primary)' : '', fontSize: '0.9rem' }}>{cat.name}</a>
                    ))}
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    {user ? (
                        <>
                            <button className="btn-primary" onClick={() => { fetchHistory(); setShowHistory(true); }}>History</button>
                            <button className="btn-primary" onClick={() => { localStorage.clear(); setUser(null); }}>Logout</button>
                        </>
                    ) : (
                        <button className="btn-primary" onClick={() => setShowAuth(true)}>Sign In</button>
                    )}
                </div>
            </nav>

            <header style={{ textAlign: 'center', padding: '8rem 5% 2rem' }}>
                <h1 style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '1.5rem', letterSpacing: '-2px' }}>
                    Humanity <span style={{ color: 'var(--primary)' }}>Empowered.</span>
                </h1>
                <div className="quote-container">
                    <AnimatePresence mode="wait">
                        <motion.p key={activeQuote} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>{quotes[activeQuote]}</motion.p>
                    </AnimatePresence>
                </div>
            </header>

            <div style={{ display: 'flex', gap: '2rem', padding: '0 5%', maxWidth: '1400px', margin: '2rem auto' }}>
                {['all', ...categories.map(c => c.id)].map(c => (
                    <div key={c} style={{ padding: '0.8rem 0', color: filter === c ? '#fff' : 'var(--text-muted)', cursor: 'pointer', borderBottom: filter === c ? '2px solid var(--primary)' : '', fontSize: '0.95rem', fontWeight: '600', textTransform: 'capitalize' }} onClick={() => setFilter(c)}>
                        {c === 'all' ? 'All Needs' : c}
                    </div>
                ))}
            </div>

            <main className="campaign-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2.5rem', padding: '4rem 5%', maxWidth: '1400px', margin: '0 auto' }}>
                {filteredCampaigns.map((camp, idx) => (
                    <motion.div key={camp.id} className="glass campaign-card" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.05 }}>
                        <img src={camp.image} alt={camp.title} />
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '800', marginBottom: '0.3rem' }}>{camp.category.toUpperCase()}</div>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.2rem', fontWeight: '700' }}>{camp.title}</h3>
                            <div className="progress-bar">
                                <div style={{ height: '100%', width: `${(camp.raised / camp.goal) * 100}%`, background: 'var(--primary)' }}></div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.6rem', fontSize: '0.85rem' }}>
                                <span style={{ fontWeight: '600' }}>₹{camp.raised.toLocaleString()}</span>
                                <span style={{ color: 'var(--text-muted)' }}>{Math.round((camp.raised / camp.goal) * 100)}%</span>
                            </div>
                        </div>
                        <button className="btn-primary" style={{ width: '100%', marginTop: '1.5rem', fontWeight: '700' }} onClick={() => openDonationInput(camp)}>Donate</button>
                    </motion.div>
                ))}
            </main>

            {/* Donation Input Modal */}
            <AnimatePresence>
                {showInputModal && (
                    <div className="modal-overlay" onClick={() => setShowInputModal(false)}>
                        <motion.div className="status-modal" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} onClick={e => e.stopPropagation()}>
                            <div className="status-icon"><HandHeart size={32} color="#3b82f6" /></div>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Empower This Cause</h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>How much would you like to contribute to {selectedCampaign.title}?</p>
                            <form onSubmit={processDonation}>
                                <input autoFocus className="input-premium" type="number" value={donationAmount} onChange={e => setDonationAmount(e.target.value)} placeholder="0.00" />
                                <button className="btn-primary" style={{ width: '100%', height: '60px', fontSize: '1.2rem', background: 'var(--primary)' }}>Pay Now</button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Success Modal */}
            <AnimatePresence>
                {showSuccess && (
                    <div className="modal-overlay" onClick={() => setShowSuccess(false)}>
                        <motion.div className="status-modal" style={{ borderColor: 'var(--accent)' }} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()}>
                            <div className="status-icon" style={{ color: 'var(--accent)' }}><CheckCircle size={32} /></div>
                            <h2 style={{ fontSize: '2.2rem', marginBottom: '1.2rem' }}>Contribution Success!</h2>
                            <p style={{ fontSize: '1.4rem', fontWeight: '700', color: '#fff', marginBottom: '1.5rem' }}>Your Help Matters! Thank You</p>
                            <div style={{ fontSize: '3rem', margin: '1rem 0' }}>❤️🙏❤️</div>
                            <button className="btn-primary" style={{ width: '100%', marginTop: '2rem' }} onClick={() => setShowSuccess(false)}>Back to Causes</button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Auth Modal (Classy) */}
            {showAuth && (
                <div className="modal-overlay" onClick={() => setShowAuth(false)}>
                    <motion.div className="status-modal" style={{ maxWidth: '400px' }} onClick={e => e.stopPropagation()}>
                        <h2 style={{ marginBottom: '2rem' }}>{authMode === 'login' ? 'Welcome Back' : 'Join HopeShare'}</h2>
                        <form onSubmit={handleAuth}>
                            {authMode === 'signup' && <input name="name" className="input-premium" style={{ fontSize: '1rem', textAlign: 'left', marginBottom: '1rem' }} placeholder="Full Name" required />}
                            <input name="email" type="email" className="input-premium" style={{ fontSize: '1rem', textAlign: 'left', marginBottom: '1rem' }} placeholder="Email" required />
                            <input name="password" type="password" className="input-premium" style={{ fontSize: '1rem', textAlign: 'left', marginBottom: '1rem' }} placeholder="Password" required />
                            <button className="btn-primary" style={{ width: '100%', height: '50px' }}>{authMode === 'login' ? 'Login' : 'Create'}</button>
                        </form>
                        <p style={{ marginTop: '1.5rem', cursor: 'pointer', color: 'var(--primary)' }} onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}>Switch to {authMode === 'login' ? 'Signup' : 'Login'}</p>
                    </motion.div>
                </div>
            )}

            {/* History Modal */}
            {showHistory && (
                <div className="modal-overlay" onClick={() => setShowHistory(false)}>
                    <motion.div className="status-modal" style={{ maxWidth: '600px', textAlign: 'left' }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <h2>Impact History</h2>
                            <X style={{ cursor: 'pointer' }} onClick={() => setShowHistory(false)} />
                        </div>
                        {history.map(item => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', marginBottom: '0.8rem' }}>
                                <div>
                                    <div style={{ fontWeight: '600' }}>{item.campaign}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(item.date).toLocaleDateString()}</div>
                                </div>
                                <div style={{ color: 'var(--accent)', fontWeight: '800' }}>+ ₹{item.amount}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            )}
        </div>
    );
}

export default App;

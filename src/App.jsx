import React, { useState, useEffect } from 'react';
import { 
  IconEgg, IconApple, IconFlame, IconBarbell, IconCalendar, IconUser, 
  IconX, IconPlus, IconMinus, IconCheck, IconChevronLeft, IconLogout 
} from '@tabler/icons-react';
import { supabase } from './supabaseClient';

const CATEGORIES = [
  { id: 'daily', label: 'Daily Foods', color: '#1B5E20' },
  { id: 'weekly', label: 'Weekly Flexibility', color: '#E65100' },
  { id: 'recommended', label: 'Recommended Additions', color: '#1E88E5' },
];

const FOOD_DATABASE = [
  // Daily
  { id: 'f1', category: 'daily', name: 'Whole egg', unit: '1 egg', kcal: 70, p: 6, c: 0.5, f: 5 },
  { id: 'f2', category: 'daily', name: 'Peanut butter', unit: '1 tbsp (16g)', kcal: 100, p: 4, c: 3, f: 8 },
  { id: 'f3', category: 'daily', name: 'Banana', unit: '1 medium', kcal: 105, p: 1, c: 27, f: 0 },
  { id: 'f4', category: 'daily', name: 'Roasted peanuts', unit: '10g', kcal: 57, p: 2.5, c: 1.5, f: 5 },
  // Weekly
  { id: 'w1', category: 'weekly', name: 'Chicken breast', unit: '100g', kcal: 165, p: 31, c: 0, f: 3.6 },
  { id: 'w2', category: 'weekly', name: 'Mixed fruit bowl', unit: '100g', kcal: 60, p: 1, c: 15, f: 0.3 },
  { id: 'w3', category: 'weekly', name: 'Curd/yogurt', unit: '100g', kcal: 61, p: 3.5, c: 4.7, f: 3.3 },
  { id: 'w4', category: 'weekly', name: 'Cooked rice', unit: '100g', kcal: 130, p: 2.7, c: 28, f: 0.3 },
  { id: 'w5', category: 'weekly', name: 'Chapati/roti', unit: '1 piece (~40g)', kcal: 120, p: 3.5, c: 20, f: 3 },
  { id: 'w6', category: 'weekly', name: 'Oats dry', unit: '100g', kcal: 389, p: 17, c: 66, f: 7 },
  { id: 'w7', category: 'weekly', name: 'Sweet potato boiled', unit: '100g', kcal: 86, p: 1.6, c: 20, f: 0.1 },
  // Recommended
  { id: 'r1', category: 'recommended', name: 'Whole milk', unit: '100ml', kcal: 61, p: 3.2, c: 4.8, f: 3.3 },
  { id: 'r2', category: 'recommended', name: 'Paneer', unit: '100g', kcal: 265, p: 18, c: 1.2, f: 20 },
  { id: 'r3', category: 'recommended', name: 'Sprouts (moong)', unit: '100g', kcal: 97, p: 7, c: 17, f: 0.4 },
  { id: 'r4', category: 'recommended', name: 'Rajma/kidney beans', unit: '100g', kcal: 127, p: 8.7, c: 22, f: 0.5 },
  { id: 'r5', category: 'recommended', name: 'Chana/chickpeas', unit: '100g', kcal: 164, p: 9, c: 27, f: 2.6 },
  { id: 'r6', category: 'recommended', name: 'Soya chunks dry', unit: '100g', kcal: 345, p: 52, c: 33, f: 0.5 },
  { id: 'r7', category: 'recommended', name: 'Almonds', unit: '10g', kcal: 58, p: 2.1, c: 2.2, f: 5 },
  { id: 'r8', category: 'recommended', name: 'Walnuts', unit: '10g', kcal: 65, p: 1.5, c: 1.4, f: 6.5 },
  { id: 'r9', category: 'recommended', name: 'Olive / coconut oil', unit: '1 tsp (5ml)', kcal: 44, p: 0, c: 0, f: 5 },
];

const MEAL_SLOTS = [
  { id: 'breakfast', name: 'Breakfast', time: 'Morning', color: 'var(--morning-color)' },
  { id: 'midMorning', name: 'Mid-morning snack', time: 'Snack', color: 'var(--snack-color)' },
  { id: 'lunch', name: 'Lunch', time: 'Afternoon', color: 'var(--lunch-color)' },
  { id: 'afternoonSnack', name: 'Afternoon snack', time: 'Snack', color: 'var(--snack-color)' },
  { id: 'dinner', name: 'Dinner', time: 'Night', color: 'var(--dinner-color)' },
  { id: 'postDinner', name: 'Post-dinner snack', time: 'Snack', color: 'var(--snack-color)' }
];

const getBlankDay = () => ({
  breakfast: [], midMorning: [], lunch: [], afternoonSnack: [], dinner: [], postDinner: []
});

export default function App() {
  const [session, setSession] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  useEffect(() => {
    if (session?.user) {
      fetchProfile();
    } else {
      setUserProfile(null);
      setLoading(false);
    }
  }, [session]);

  const fetchProfile = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single();
      
    if (data) setUserProfile(data);
    setLoading(false);
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>Loading...</div>;

  if (!session) {
    return <Login />;
  }
  
  if (!userProfile) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>Loading profile...</div>;
  }
  
  return <MainApp user={userProfile} session={session} />;
}

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: 'User', age: 22, weight: 58, height: 180, goal: 'muscle gain'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setErrorMsg(error.message);
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setErrorMsg(error.message);
      } else if (data.user) {
        const { error: profileError } = await supabase.from('profiles').insert({
          id: data.user.id,
          ...formData,
          targets: { kcal: 2800, p: 140, c: 320, f: 80 }
        });
        if (profileError) setErrorMsg(profileError.message);
        else setErrorMsg('Account created successfully! Check your email if verification is required, otherwise you are logged in.');
      }
    }
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'var(--bg-color)' }}>
      <div className="flat-card" style={{ padding: '32px', maxWidth: '400px', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <IconBarbell size={48} color="var(--primary-color)" />
          <h1 style={{ marginTop: '16px', color: 'var(--primary-color)' }}>MuscleTracker</h1>
          <p className="text-gray">Nutrition for Gains</p>
        </div>
        
        {errorMsg && <div style={{ background: '#FFEBEE', color: '#D32F2F', padding: '12px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' }}>{errorMsg}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '14px', fontWeight: 'bold' }}>Email</label>
            <input type="email" required style={{ width: '100%', marginTop: '4px' }} value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: '14px', fontWeight: 'bold' }}>Password</label>
            <input type="password" required minLength={6} style={{ width: '100%', marginTop: '4px' }} value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          {!isLogin && (
            <>
              <div style={{ borderTop: '1px solid var(--border-color)', margin: '8px 0' }} />
              <div>
                <label style={{ fontSize: '14px', fontWeight: 'bold' }}>Name</label>
                <input required style={{ width: '100%', marginTop: '4px' }} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '14px', fontWeight: 'bold' }}>Age</label>
                  <input type="number" required style={{ width: '100%', marginTop: '4px' }} value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '14px', fontWeight: 'bold' }}>Weight (kg)</label>
                  <input type="number" required style={{ width: '100%', marginTop: '4px' }} value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: '14px', fontWeight: 'bold' }}>Height (cm)</label>
                <input type="number" required style={{ width: '100%', marginTop: '4px' }} value={formData.height} onChange={e => setFormData({...formData, height: e.target.value})} />
              </div>
            </>
          )}

          <button type="submit" disabled={loading} className="button-primary" style={{ marginTop: '8px' }}>
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '14px' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button className="text-green" style={{ fontWeight: 'bold', textDecoration: 'underline' }} onClick={() => {setIsLogin(!isLogin); setErrorMsg(null);}}>
            {isLogin ? 'Sign up' : 'Login'}
          </button>
        </div>
      </div>
    </div>
  );
}

function MainApp({ user, session }) {
  const [view, setView] = useState('month'); // 'month' | 'week' | 'day'
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [logs, setLogs] = useState({});
  const [loadingLogs, setLoadingLogs] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    setLoadingLogs(true);
    const { data, error } = await supabase
      .from('daily_logs')
      .select('*')
      .eq('user_id', session.user.id);
      
    if (data) {
      const logsObj = {};
      data.forEach(row => {
        logsObj[row.date] = row.logs;
      });
      setLogs(logsObj);
    }
    setLoadingLogs(false);
  };

  const getDayStats = (dateStr) => {
    const dayLog = logs[dateStr] || getBlankDay();
    let kcal = 0, p = 0, c = 0, f = 0;
    Object.values(dayLog).forEach(mealFoods => {
      mealFoods.forEach(food => {
        kcal += food.kcal * food.qty;
        p += food.p * food.qty;
        c += food.c * food.qty;
        f += food.f * food.qty;
      });
    });
    return { kcal, p, c, f };
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (loadingLogs) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>Loading logs...</div>;
  }

  return (
    <div className="app-container">
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', background: 'white', padding: '16px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconUser color="var(--primary-color)" />
          <strong style={{ fontSize: '18px' }}>{user.name}</strong>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '4px', background: 'var(--bg-color)', padding: '4px', borderRadius: '8px', marginRight: '8px' }}>
            <button 
              style={{ padding: '8px 16px', borderRadius: '6px', background: view === 'month' ? 'white' : 'transparent', fontWeight: view === 'month' ? 'bold' : 'normal', boxShadow: view === 'month' ? '0 1px 2px rgba(0,0,0,0.1)' : 'none' }}
              onClick={() => setView('month')}>Month</button>
            <button 
              style={{ padding: '8px 16px', borderRadius: '6px', background: view === 'week' ? 'white' : 'transparent', fontWeight: view === 'week' ? 'bold' : 'normal', boxShadow: view === 'week' ? '0 1px 2px rgba(0,0,0,0.1)' : 'none' }}
              onClick={() => setView('week')}>Week</button>
          </div>
          <button onClick={handleLogout} className="button-secondary" style={{ padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IconLogout size={20} />
          </button>
        </div>
      </nav>

      {view === 'month' && (
        <MonthView 
          selectedDate={selectedDate} 
          setSelectedDate={setSelectedDate} 
          setView={setView} 
          getDayStats={getDayStats} 
          user={user} 
        />
      )}
      {view === 'week' && (
        <WeekView 
          selectedDate={selectedDate} 
          setSelectedDate={setSelectedDate} 
          setView={setView} 
          getDayStats={getDayStats} 
          user={user} 
          logs={logs}
        />
      )}
      {view === 'day' && (
        <DayView 
          date={selectedDate} 
          user={user} 
          session={session}
          logs={logs} 
          setLogs={setLogs} 
          goBack={() => setView('month')} 
        />
      )}
    </div>
  );
}

function MonthView({ selectedDate, setSelectedDate, setView, getDayStats, user }) {
  const current = new Date(selectedDate);
  const year = current.getFullYear();
  const month = current.getMonth();
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  
  const blanks = Array.from({ length: firstDay === 0 ? 6 : firstDay - 1 }).map((_, i) => <div key={`blank-${i}`} />);
  const days = Array.from({ length: daysInMonth }).map((_, i) => {
    const d = i + 1;
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const stats = getDayStats(dateStr);
    const kcalPct = Math.min((stats.kcal / user.targets.kcal) * 100, 100);
    const isLogged = stats.kcal > 0;
    
    let ringColor = '#DEE2E6'; // gray
    if (kcalPct >= 95) ringColor = '#4CAF50'; // green
    else if (kcalPct > 0) ringColor = '#FF8F00'; // amber

    return (
      <div 
        key={d} 
        className="flat-card"
        style={{ 
          aspectRatio: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', border: dateStr === selectedDate ? '2px solid var(--primary-color)' : '1px solid var(--border-color)'
        }}
        onClick={() => { setSelectedDate(dateStr); setView('day'); }}
      >
        <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '4px' }}>{d}</div>
        {isLogged ? (
          <div className="ring-chart" style={{ background: `conic-gradient(${ringColor} ${kcalPct}%, #F8F9FA ${kcalPct}%)` }}>
            <span className="ring-content">{Math.round(kcalPct)}%</span>
          </div>
        ) : (
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#DEE2E6', marginTop: '16px' }} />
        )}
      </div>
    );
  });

  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><IconCalendar /> {monthNames[month]} {year}</h2>
        <div style={{ fontSize: '14px', color: 'var(--text-light)' }}>Click a day to view / edit logs</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', marginBottom: '8px', textAlign: 'center', fontWeight: 'bold', fontSize: '12px', color: 'var(--text-light)' }}>
        <div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div><div>Sun</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
        {blanks}
        {days}
      </div>
    </div>
  );
}

function WeekView({ selectedDate, setSelectedDate, setView, getDayStats, user, logs }) {
  const current = new Date(selectedDate);
  const day = current.getDay();
  const diff = current.getDate() - day + (day === 0 ? -6 : 1); 
  const monday = new Date(current.setDate(diff));

  const weekDays = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(monday);
    d.setDate(d.getDate() + i);
    return d;
  });

  const allWeeklyFoodsLogged = { chapati: 0, oats: 0, sweetPotato: 0, curdRice: 0, chicken: 0, fruits: 0 };
  weekDays.forEach((d) => {
    const dateStr = d.toISOString().split('T')[0];
    const dayLog = logs[dateStr];
    if (dayLog) {
      if (dayLog.dinner?.some(f => f.name.includes('Chapati'))) allWeeklyFoodsLogged.chapati++;
      if (dayLog.breakfast?.some(f => f.name.includes('Oats'))) allWeeklyFoodsLogged.oats++;
      if (Object.values(dayLog).some(slot => slot.some(f => f.name.includes('Sweet potato')))) allWeeklyFoodsLogged.sweetPotato++;
      if (dayLog.dinner?.some(f => f.name.includes('Curd'))) allWeeklyFoodsLogged.curdRice++;
      if (Object.values(dayLog).some(slot => slot.some(f => f.name.includes('Chicken')))) allWeeklyFoodsLogged.chicken++;
      if (Object.values(dayLog).some(slot => slot.some(f => f.name.includes('Mixed fruit')))) allWeeklyFoodsLogged.fruits++;
    }
  });

  const checkBoxes = [
    { label: 'Chapati (5 nights/wk)', cur: allWeeklyFoodsLogged.chapati, target: 5 },
    { label: 'Oats (Wed & Sat morn)', cur: allWeeklyFoodsLogged.oats, target: 2 },
    { label: 'Sweet potato (Wed & Sat)', cur: allWeeklyFoodsLogged.sweetPotato, target: 2 },
    { label: 'Curd rice (Wed night)', cur: allWeeklyFoodsLogged.curdRice, target: 1 },
    { label: 'Chicken (1/wk)', cur: allWeeklyFoodsLogged.chicken, target: 1 },
    { label: 'Mixed fruits (1/wk)', cur: allWeeklyFoodsLogged.fruits, target: 1 },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '16px' }}>This Week</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', marginBottom: '24px' }}>
        {weekDays.map((d, i) => {
          const dateStr = d.toISOString().split('T')[0];
          const stats = getDayStats(dateStr);
          const pct = Math.min((stats.kcal / user.targets.kcal) * 100, 100);
          const dayNames = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
          return (
            <div 
              key={i} 
              className="flat-card" 
              style={{ padding: '8px', textAlign: 'center', cursor: 'pointer' }}
              onClick={() => { setSelectedDate(dateStr); setView('day'); }}
            >
              <div style={{ fontSize: '12px', color: 'var(--text-light)', marginBottom: '4px' }}>{dayNames[i]}</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px' }}>{d.getDate()}</div>
              <div style={{ height: '60px', width: '12px', background: 'var(--border-color)', margin: '0 auto', borderRadius: '6px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', bottom: 0, width: '100%', height: `${pct}%`, background: pct >= 95 ? '#4CAF50' : 'var(--accent-color)' }} />
              </div>
              <div style={{ fontSize: '10px', marginTop: '4px' }}>{Math.round(pct)}%</div>
            </div>
          );
        })}
      </div>

      <div className="flat-card" style={{ padding: '16px' }}>
        <h3 style={{ marginBottom: '12px', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconCheck color="var(--primary-color)" size={20} /> Weekly Pattern Rules
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {checkBoxes.map((cb, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', background: 'var(--bg-color)', padding: '8px 12px', borderRadius: '6px' }}>
              <span>{cb.label}</span>
              <span style={{ fontWeight: 'bold', color: cb.cur >= cb.target ? '#2E7D32' : 'var(--text-light)' }}>
                {cb.cur} / {cb.target}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DayView({ date, user, session, logs, setLogs, goBack }) {
  const [modalSlot, setModalSlot] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const currentLog = logs[date] || getBlankDay();

  let totalKcal = 0, totalP = 0, totalC = 0, totalF = 0;
  Object.values(currentLog).forEach(meal => {
    meal.forEach(f => {
      totalKcal += f.kcal * f.qty;
      totalP += f.p * f.qty;
      totalC += f.c * f.qty;
      totalF += f.f * f.qty;
    });
  });

  const remainingKcal = Math.max(user.targets.kcal - totalKcal, 0);
  const remainingP = Math.max(user.targets.p - totalP, 0);
  const remainingC = Math.max(user.targets.c - totalC, 0);
  const remainingF = Math.max(user.targets.f - totalF, 0);

  const kcalPct = Math.min((totalKcal / user.targets.kcal) * 100, 100);
  const pPct = Math.min((totalP / user.targets.p) * 100, 100);
  const cPct = Math.min((totalC / user.targets.c) * 100, 100);
  const fPct = Math.min((totalF / user.targets.f) * 100, 100);

  const removeFood = (slotId, idx) => {
    const newLogs = { ...logs };
    if (!newLogs[date]) newLogs[date] = getBlankDay();
    newLogs[date][slotId].splice(idx, 1);
    setLogs(newLogs);
  };

  const addFood = (slotId, foodItem, qty) => {
    const newLogs = { ...logs };
    if (!newLogs[date]) newLogs[date] = getBlankDay();
    newLogs[date][slotId].push({ ...foodItem, qty });
    setLogs(newLogs);
    setModalSlot(null);
  };

  const handleSaveToCloud = async () => {
    setIsSaving(true);
    
    // Check if it's empty, if empty we can just save it or delete it.
    // For simplicity, we just save the blank JSON.
    const { error } = await supabase
      .from('daily_logs')
      .upsert({
        user_id: session.user.id,
        date: date,
        logs: currentLog
      }, { onConflict: 'user_id, date' });
      
    setIsSaving(false);
    
    if (error) {
      alert("Error saving: " + error.message);
    } else {
      goBack(); // Return to calendar on success
    }
  };

  const getSuggestion = (slotId) => {
    if (slotId === 'postDinner') return null;
    if (totalP / user.targets.p < 0.4 && ['breakfast', 'midMorning'].includes(slotId)) {
      return "You need more protein — consider eggs, chicken, or paneer for your next meal.";
    }
    if (totalC / user.targets.c < 0.5 && slotId === 'lunch') {
      return "Carbs are running low today. Consider oats, rice, or sweet potato.";
    }
    return "You're on track. Maintain balance in the next meal.";
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button className="button-secondary" onClick={goBack} style={{ padding: '8px', border: 'none' }}><IconChevronLeft /></button>
        <h2 style={{ flex: 1 }}>{new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</h2>
      </div>

      <div className="flat-card" style={{ padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '16px' }}>
          <ProgressItem label="Calories" current={totalKcal} target={user.targets.kcal} pct={kcalPct} unit="kcal" color="var(--primary-color)" />
          <ProgressItem label="Protein" current={totalP} target={user.targets.p} pct={pPct} unit="g" color="#1E88E5" />
          <ProgressItem label="Carbs" current={totalC} target={user.targets.c} pct={cPct} unit="g" color="#FF8F00" />
          <ProgressItem label="Fat" current={totalF} target={user.targets.f} pct={fPct} unit="g" color="#E53935" />
        </div>
        <div style={{ textAlign: 'center', fontSize: '13px', fontWeight: 'bold', color: 'var(--text-light)', background: 'var(--bg-color)', padding: '8px', borderRadius: '4px' }}>
          Remaining — {remainingKcal.toFixed(0)} kcal · {remainingP.toFixed(1)}g protein · {remainingC.toFixed(1)}g carbs · {remainingF.toFixed(1)}g fat
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '80px' }}>
        {MEAL_SLOTS.map((slot, idx) => {
          const foods = currentLog[slot.id];
          let sKcal = 0, sP = 0, sC = 0, sF = 0;
          foods.forEach(f => {
            sKcal += f.kcal * f.qty; sP += f.p * f.qty; sC += f.c * f.qty; sF += f.f * f.qty;
          });

          return (
            <div key={slot.id} className="flat-card" style={{ borderLeft: `6px solid ${slot.color}`, overflow: 'hidden' }}>
              <div style={{ padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '16px' }}>{slot.name} <span style={{ fontSize: '12px', color: 'var(--text-light)', fontWeight: 'normal', marginLeft: '8px' }}>{slot.time}</span></h3>
                  <button className="button-secondary" style={{ padding: '6px 12px', fontSize: '13px' }} onClick={() => setModalSlot(slot.id)}>+ Add Food</button>
                </div>
                
                {foods.length > 0 ? (
                  <div style={{ marginBottom: '12px' }}>
                    {foods.map((food, fidx) => (
                      <div key={fidx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border-color)', fontSize: '14px' }}>
                        <div>
                          <strong>{food.name}</strong>
                          <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>
                            Qty: {(food.qty).toFixed(1)} x {food.unit}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <span style={{ color: 'var(--text-gray)' }}>{(food.kcal * food.qty).toFixed(0)} kcal · {(food.p * food.qty).toFixed(1)}g P</span>
                          <button onClick={() => removeFood(slot.id, fidx)} style={{ color: '#E53935' }}><IconX size={18} /></button>
                        </div>
                      </div>
                    ))}
                    <div style={{ marginTop: '12px', fontSize: '13px', background: 'var(--bg-color)', padding: '8px', borderRadius: '4px', textAlign: 'right' }}>
                      This meal: <strong>{sKcal.toFixed(0)} kcal</strong> · {sP.toFixed(1)}g P · {sC.toFixed(1)}g C · {sF.toFixed(1)}g F
                    </div>
                  </div>
                ) : (
                  <div style={{ padding: '16px 0', color: 'var(--text-light)', fontSize: '14px', fontStyle: 'italic' }}>
                    No foods added yet.
                  </div>
                )}
                
                {foods.length > 0 && idx < MEAL_SLOTS.length - 1 && (
                  <div style={{ marginTop: '12px', fontSize: '12px', color: '#1B5E20', display: 'flex', alignItems: 'center', gap: '6px', background: '#E8F5E9', padding: '8px', borderRadius: '4px' }}>
                    <IconApple size={16} /> {getSuggestion(slot.id)}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <button className="button-primary" disabled={isSaving} style={{ width: '100%', padding: '16px', fontSize: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center' }} onClick={handleSaveToCloud}>
            <IconCheck style={{ marginRight: '8px' }} /> {isSaving ? 'Saving to Cloud...' : 'Save & Return to Calendar'}
          </button>
        </div>
      </div>

      {modalSlot && (
        <FoodModal 
          onClose={() => setModalSlot(null)} 
          onAdd={(food, qty) => addFood(modalSlot, food, qty)} 
          slotName={MEAL_SLOTS.find(m => m.id === modalSlot).name} 
        />
      )}
    </div>
  );
}

function ProgressItem({ label, current, target, pct, unit, color }) {
  return (
    <div>
      <div style={{ fontSize: '12px', color: 'var(--text-light)', marginBottom: '4px' }}>{label}</div>
      <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{current.toFixed(0)} <span style={{ fontSize: '12px', fontWeight: 'normal' }}>/ {target}{unit}</span></div>
      <div className="progress-bar-bg" style={{ marginTop: '6px' }}>
        <div className="progress-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

function FoodModal({ onClose, onAdd, slotName }) {
  const [selectedFood, setSelectedFood] = useState(null);
  const [qty, setQty] = useState(1);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '16px' }}>
      <div className="flat-card" style={{ width: '100%', maxWidth: '500px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', background: 'white' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>Add to {slotName}</h3>
          <button onClick={onClose}><IconX /></button>
        </div>
        
        <div style={{ padding: '16px', overflowY: 'auto', flex: 1 }}>
          {selectedFood ? (
            <div>
              <button onClick={() => setSelectedFood(null)} className="button-secondary" style={{ padding: '4px 8px', fontSize: '12px', marginBottom: '16px', border: 'none' }}>&larr; Back to foods</button>
              <h2 style={{ marginBottom: '8px' }}>{selectedFood.name}</h2>
              <p style={{ color: 'var(--text-light)', marginBottom: '24px' }}>Per {selectedFood.unit}: {selectedFood.kcal} kcal | {selectedFood.p}g P | {selectedFood.c}g C | {selectedFood.f}g F</p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', justifyContent: 'center' }}>
                <button className="button-secondary" style={{ padding: '12px' }} onClick={() => setQty(Math.max(0.5, qty - 0.5))}><IconMinus size={18} /></button>
                <div style={{ fontSize: '24px', fontWeight: 'bold', width: '60px', textAlign: 'center' }}>
                  {qty}
                </div>
                <button className="button-secondary" style={{ padding: '12px' }} onClick={() => setQty(qty + 0.5)}><IconPlus size={18} /></button>
              </div>

              <div className="flat-card" style={{ padding: '16px', background: '#F8F9FA', marginBottom: '24px', textAlign: 'center' }}>
                <div style={{ fontSize: '14px', color: 'var(--text-light)' }}>Total for {qty} x {selectedFood.unit}</div>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--primary-color)', marginTop: '8px' }}>
                  {(selectedFood.kcal * qty).toFixed(0)} kcal
                </div>
                <div style={{ fontSize: '14px', marginTop: '4px' }}>
                  {(selectedFood.p * qty).toFixed(1)}g P · {(selectedFood.c * qty).toFixed(1)}g C · {(selectedFood.f * qty).toFixed(1)}g F
                </div>
              </div>

              <button className="button-primary" style={{ width: '100%', padding: '14px', fontSize: '16px' }} onClick={() => onAdd(selectedFood, qty)}>
                Confirm Add
              </button>
            </div>
          ) : (
            <div>
              {CATEGORIES.map(cat => (
                <div key={cat.id} style={{ marginBottom: '24px' }}>
                  <h4 style={{ color: cat.color, borderBottom: `2px solid ${cat.color}`, paddingBottom: '4px', marginBottom: '12px', display: 'inline-block' }}>{cat.label}</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {FOOD_DATABASE.filter(f => f.category === cat.id).map(f => (
                      <div key={f.id} 
                           className="flat-card" 
                           style={{ padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'background 0.2s' }}
                           onClick={() => { setSelectedFood(f); setQty(1); }}>
                        <div>
                          <strong>{f.name}</strong>
                          <div style={{ fontSize: '12px', color: 'var(--text-light)', marginTop: '4px' }}>
                            {f.kcal} kcal | {f.p}g P per {f.unit}
                          </div>
                        </div>
                        <IconPlus size={20} color="var(--primary-color)" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

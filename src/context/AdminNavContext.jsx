import React, { createContext, useContext, useState } from 'react';

/**
 * AdminNavContext — AdminDashboard তার tab list এখানে publish করে,
 * AdminLayout সেটা বাম পাশের sidebar-এ দেখায়।
 * ফলে সব admin item এখন সুন্দরভাবে left sidebar-এ থাকে।
 */
const AdminNavContext = createContext({
  items: [],            // [{ id, label }]
  active: '',
  select: () => {},
  setNav: () => {},
});

export function AdminNavProvider({ children }) {
  const [nav, setNav] = useState({ items: [], active: '', select: () => {} });
  return (
    <AdminNavContext.Provider value={{ ...nav, setNav }}>
      {children}
    </AdminNavContext.Provider>
  );
}

export const useAdminNav = () => useContext(AdminNavContext);

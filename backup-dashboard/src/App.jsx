import React, { useState, useEffect } from 'react';
import { Activity, Database, Shield, Lock, Play, RotateCcw, Search, FileArchive, HardDrive } from 'lucide-react';
import './App.css';

export default function App() {
  const [page, setPage] = useState('home');
  const [backups, setBackups] = useState([
    { id: 1, name: 'Database_Backup', status: 'encrypting', progress: 67, size: '2.4 GB', time: '2m 15s' },
    { id: 2, name: 'User_Files', status: 'compressing', progress: 34, size: '8.1 GB', time: '5m 42s' }
  ]);
  const [recoveryPath, setRecoveryPath] = useState('');
  const [logs, setLogs] = useState([
    { type: 'success', message: '[12:34:21] Backup initiated for Database_Backup' },
    { type: 'info', message: '[12:34:22] Encryption started with AES-256' },
    { type: 'warning', message: '[12:34:45] High memory usage detected (87%)' }
  ]);
  const [stats, setStats] = useState({
    activeProcesses: 4,
    storageUsed: '12.4 TB',
    encryption: 'AES-256',
    totalBackups: 127
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setBackups(prev => prev.map(backup => ({
        ...backup,
        progress: Math.min(backup.progress + Math.random() * 5, 100)
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleStartBackup = () => {
    const newBackup = {
      id: Date.now(),
      name: `Backup_${new Date().toLocaleTimeString()}`,
      status: 'encrypting',
      progress: 0,
      size: `${(Math.random() * 10).toFixed(1)} GB`,
      time: '0m 0s'
    };
    setBackups([...backups, newBackup]);
    setLogs([{ type: 'success', message: `[${new Date().toLocaleTimeString()}] New backup started: ${newBackup.name}` }, ...logs]);
  };

  const handleRecover = () => {
    if (recoveryPath) {
      setLogs([
        { type: 'success', message: `[${new Date().toLocaleTimeString()}] Recovery initiated from: ${recoveryPath}` },
        { type: 'info', message: `[${new Date().toLocaleTimeString()}] Decrypting backup files...` },
        ...logs
      ]);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Shield size={20}/>
          </div>
          Vaultex
        </div>
        <div className="nav-menu">
          <button className={`nav-btn ${page==='home'?'active':''}`} onClick={()=>setPage('home')}>
            <Activity size={18}/> System Health
          </button>
          <button className={`nav-btn ${page==='backup'?'active':''}`} onClick={()=>setPage('backup')}>
            <Database size={18}/> Backups
          </button>
          <button className={`nav-btn ${page==='recovery'?'active':''}`} onClick={()=>setPage('recovery')}>
            <RotateCcw size={18}/> Recovery
          </button>
        </div>
      </div>

      <div className="main-content">
        <header>
          <h1>{page === 'home' ? 'System Overview' : page === 'backup' ? 'Backup Controls' : 'Data Recovery'}</h1>
          <div className="header-actions">
            {page === 'backup' && (
              <button className="btn-primary" onClick={handleStartBackup}>
                <Play size={16}/> Start Backup
              </button>
            )}
          </div>
        </header>

        <div className="content-scroll">
          {page === 'home' && (
            <>
              <div className="stats-grid">
                <div className="stat-card">
                  <div>
                    <div className="stat-label">Active Processes</div>
                    <div className="stat-value">{stats.activeProcesses}</div>
                  </div>
                  <Activity color="#6366f1" size={32}/>
                </div>
                <div className="stat-card">
                  <div>
                    <div className="stat-label">Storage Used</div>
                    <div className="stat-value">{stats.storageUsed}</div>
                  </div>
                  <HardDrive color="#3b82f6" size={32}/>
                </div>
                <div className="stat-card">
                  <div>
                    <div className="stat-label">Encryption</div>
                    <div className="stat-value">{stats.encryption}</div>
                  </div>
                  <Lock color="#a855f7" size={32}/>
                </div>
                <div className="stat-card">
                  <div>
                    <div className="stat-label">Total Backups</div>
                    <div className="stat-value">{stats.totalBackups}</div>
                  </div>
                  <FileArchive color="#10b981" size={32}/>
                </div>
              </div>

              <div className="terminal-log">
                <div style={{marginBottom: '1rem', fontWeight: 'bold', color: '#f1f5f9'}}>System Logs</div>
                {logs.slice(0, 5).map((log, i) => (
                  <div key={i} className="log-line">
                    <span className={`text-${log.type}`}>{log.message}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {page === 'backup' && (
            <div className="table-container">
              <div className="table-header">
                <h3>Active Backups</h3>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Backup Name</th>
                    <th>Status</th>
                    <th>Progress</th>
                    <th>Size</th>
                    <th>Time Remaining</th>
                  </tr>
                </thead>
                <tbody>
                  {backups.map(backup => (
                    <tr key={backup.id}>
                      <td>{backup.name}</td>
                      <td>
                        <span className={`badge badge-${backup.status}`}>
                          {backup.status}
                        </span>
                      </td>
                      <td>
                        <div className="progress-bg">
                          <div className="progress-fill" style={{width: `${backup.progress}%`}}></div>
                        </div>
                      </td>
                      <td>{backup.size}</td>
                      <td>{backup.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {page === 'recovery' && (
            <div className="recovery-panel">
              <h3>Restore from Backup</h3>
              <p style={{color: 'var(--text-muted)', marginBottom: '1.5rem'}}>
                Enter the backup path or ID to initiate recovery process
              </p>
              <div className="input-group">
                <div className="input-wrapper">
                  <Search className="input-icon" size={18}/>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="/vault/backups/2024-02-17_backup.enc"
                    value={recoveryPath}
                    onChange={(e) => setRecoveryPath(e.target.value)}
                  />
                </div>
                <button className="btn-primary" onClick={handleRecover}>
                  <RotateCcw size={16}/> Recover
                </button>
              </div>

              <div className="terminal-log">
                <div style={{marginBottom: '1rem', fontWeight: 'bold', color: '#f1f5f9'}}>Recovery Logs</div>
                {logs.map((log, i) => (
                  <div key={i} className="log-line">
                    <span className={`text-${log.type}`}>{log.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
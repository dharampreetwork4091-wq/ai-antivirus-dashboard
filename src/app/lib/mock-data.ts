
import { Device, TelemetryEvent, Alert, Incident, SecurityPolicy } from './types';

export const MOCK_POLICIES: SecurityPolicy[] = [
  { id: 'p1', name: 'Strict Mode', mode: 'Strict', anomaly_threshold: 30, auto_quarantine: true, alert_level: 'High' },
  { id: 'p2', name: 'Balanced Mode', mode: 'Balanced', anomaly_threshold: 60, auto_quarantine: false, alert_level: 'Medium' },
  { id: 'p3', name: 'Minimal Mode', mode: 'Minimal', anomaly_threshold: 85, auto_quarantine: false, alert_level: 'Low' },
];

export const MOCK_DEVICES: Device[] = [
  { id: 'dev-001', name: 'CEO-LAPTOP', os: 'Windows 11', ip_address: '192.168.1.15', status: 'Online', risk_score: 12, last_check_in: new Date().toISOString(), policy_id: 'p1' },
  { id: 'dev-002', name: 'HR-PC-04', os: 'Windows 10', ip_address: '192.168.1.42', status: 'Online', risk_score: 45, last_check_in: new Date().toISOString(), policy_id: 'p2' },
  { id: 'dev-003', name: 'DEV-WORKSTATION-X', os: 'Ubuntu 22.04', ip_address: '192.168.1.101', status: 'Online', risk_score: 8, last_check_in: new Date().toISOString(), policy_id: 'p1' },
  { id: 'dev-004', name: 'SALES-TAB-12', os: 'Android 13', ip_address: '10.0.0.55', status: 'Online', risk_score: 78, last_check_in: new Date().toISOString(), policy_id: 'p2' },
  { id: 'dev-005', name: 'FILE-SERVER-01', os: 'Windows Server 2022', ip_address: '192.168.1.5', status: 'Online', risk_score: 5, last_check_in: new Date().toISOString(), policy_id: 'p1' },
];

const PROCESSES = ['chrome.exe', 'slack.exe', 'powershell.exe', 'svchost.exe', 'outlook.exe', 'node.exe', 'unknown_proc_82.exe'];
const FILE_ACTIONS = ['Read C:\\Users\\...\\config.json', 'Write C:\\Windows\\temp\\~tmp.dat', 'Deleted D:\\Projects\\secret.zip', 'Modified C:\\Windows\\System32\\drivers\\etc\\hosts'];
const NETWORK_ACTIONS = ['HTTPS -> 104.244.42.1', 'TCP OUT -> 203.0.113.5:4444', 'DNS Query -> suspicious.domain.org', 'LDAP Sync -> 192.168.1.5'];

export const generateTelemetry = (deviceId: string): TelemetryEvent => {
  const isSuspicious = Math.random() > 0.85;
  const score = isSuspicious ? Math.floor(Math.random() * 40) + 60 : Math.floor(Math.random() * 20);
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    device_id: deviceId,
    timestamp: new Date().toISOString(),
    process_name: isSuspicious ? 'powershell.exe' : PROCESSES[Math.floor(Math.random() * PROCESSES.length)],
    file_activity: isSuspicious ? FILE_ACTIONS[Math.floor(Math.random() * FILE_ACTIONS.length)] : 'Normal file operations',
    network_activity: isSuspicious ? NETWORK_ACTIONS[1] : NETWORK_ACTIONS[Math.floor(Math.random() * NETWORK_ACTIONS.length)],
    cpu_usage: isSuspicious ? Math.floor(Math.random() * 40) + 50 : Math.floor(Math.random() * 15),
    anomaly_score: score,
    threat_status: score > 75 ? 'Malware' : score > 40 ? 'Suspicious' : 'Safe',
  };
};

export const MOCK_ALERTS: Alert[] = [
  { id: 'alt-001', device_id: 'dev-004', threat_type: 'Unauthorized Network Connection', severity: 'Critical Malware', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), resolved: false, description: 'Reverse shell detected on port 4444 targeting known C2 server.' },
  { id: 'alt-002', device_id: 'dev-002', threat_type: 'Excessive File Modification', severity: 'Suspicious Activity', timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), resolved: false, description: 'High frequency of file renaming detected in user document folders.' },
];

export const MOCK_INCIDENTS: Incident[] = [
  { incident_id: 'inc-9921', device_id: 'dev-004', threat_type: 'Ransomware Attempt', severity: 'Critical Malware', detection_time: new Date(Date.now() - 86400000).toISOString(), response_action: 'Device Isolated', analyst_notes: 'Encrypter process killed. Forensic image pending.', status: 'Under Investigation' },
];

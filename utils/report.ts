import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as MailComposer from 'expo-mail-composer';
import { ActivityItemProps } from '@/context/ActivityContext';

export interface ReportMetadata {
    userName?: string;
    dateOfBirth?: string;
    reportID?: string;
}

export const generateMedicalReport = async (activities: ActivityItemProps[], period: string, metadata?: ReportMetadata) => {
    const now = new Date();
    const waterLogs = activities.filter(a => a.type === 'water');
    const voidLogs = activities.filter(a => a.type === 'voiding');
    const bowelLogs = activities.filter(a => a.type === 'bowel');

    const totalWater = waterLogs.reduce((acc, curr) => {
        const val = parseInt(curr.amount?.match(/(\d+)/)?.[0] || '0', 10);
        return acc + val;
    }, 0);

    const reportID = metadata?.reportID || Math.random().toString(36).substr(2, 9).toUpperCase();

    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <title>Medical Report</title>
            <style>
                body {
                    font-family: 'Helvetica', 'Arial', sans-serif;
                    color: #333;
                    padding: 40px;
                    line-height: 1.6;
                }
                .header-wrapper {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    border-bottom: 2px solid #EFAA2B;
                    padding-bottom: 20px;
                    margin-bottom: 30px;
                }
                .report-info {
                    text-align: right;
                    font-size: 12px;
                    color: #666;
                }
                .patient-info {
                    background: #fdfaf3;
                    padding: 15px;
                    border-radius: 8px;
                    margin-bottom: 30px;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 30px;
                    border: 1px solid #f1e6cf;
                }
                .info-item {
                    display: flex;
                    flex-direction: column;
                }
                .info-label {
                    font-size: 10px;
                    text-transform: uppercase;
                    color: #999;
                    font-weight: bold;
                }
                .info-value {
                    font-size: 16px;
                    color: #221c10;
                    font-weight: bold;
                }
                .header h1 {
                    margin: 0;
                    color: #221c10;
                    font-size: 28px;
                }
                .header p {
                    margin: 5px 0 0;
                    color: #666;
                    font-size: 14px;
                }
                .section {
                    margin-bottom: 30px;
                }
                .section-title {
                    font-size: 18px;
                    font-weight: bold;
                    color: #EFAA2B;
                    border-bottom: 1px solid #eee;
                    padding-bottom: 5px;
                    margin-bottom: 15px;
                    text-transform: uppercase;
                }
                .stats-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                    margin-bottom: 20px;
                }
                .stat-card {
                    background: #f9f9f9;
                    padding: 15px;
                    border-radius: 8px;
                    border-left: 4px solid #EFAA2B;
                }
                .stat-value {
                    font-size: 24px;
                    font-weight: bold;
                    color: #221c10;
                }
                .stat-label {
                    font-size: 12px;
                    color: #666;
                    text-transform: uppercase;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 10px;
                }
                th, td {
                    text-align: left;
                    padding: 10px;
                    border-bottom: 1px solid #eee;
                }
                th {
                    background: #f5f5f5;
                    font-size: 12px;
                    color: #666;
                }
                .footer {
                    margin-top: 50px;
                    text-align: center;
                    font-size: 12px;
                    color: #999;
                    border-top: 1px solid #eee;
                    padding-top: 20px;
                }
            </style>
        </head>
        <body>
            <div class="header-wrapper">
                <div class="header">
                    <h1>Bladder Health Report</h1>
                    <p>Clinical Activity Log</p>
                </div>
                <div class="report-info">
                    <strong>Report ID:</strong> ${reportID}<br>
                    <strong>Generated:</strong> ${now.toLocaleDateString()} ${now.toLocaleTimeString()}
                </div>
            </div>

            <div class="patient-info">
                <div class="info-item">
                    <span class="info-label">Patient Name</span>
                    <span class="info-value">${metadata?.userName || 'Personal Report'}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Reporting Period</span>
                    <span class="info-value">${period}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Device Type</span>
                    <span class="info-value">Mobile iOS/Android</span>
                </div>
            </div>

            <div class="section">
                <div class="section-title">Summary Statistics</div>
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-value">${waterLogs.length}</div>
                        <div class="stat-label">Total Water Intakes</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${voidLogs.length}</div>
                        <div class="stat-label">Total Voids</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${bowelLogs.length}</div>
                        <div class="stat-label">Bowel Movements</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${(totalWater / 1000).toFixed(1)}L</div>
                        <div class="stat-label">Total Hydration Volume</div>
                    </div>
                </div>
            </div>

            <div class="section">
                <div class="section-title">Latest Activity Logs</div>
                <table>
                    <thead>
                        <tr>
                            <th>Date & Time</th>
                            <th>Type</th>
                            <th>Value / Detail</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${activities.slice(0, 30).map(log => `
                            <tr>
                                <td>${new Date(log.timestamp).toLocaleString()}</td>
                                <td style="text-transform: capitalize;">${log.type}</td>
                                <td>${log.amount || log.tag || '-'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <div class="section">
                <div class="section-title">Clinical Notes</div>
                <p style="font-size: 14px;">This report is intended for medical consultation. Patterns in voiding frequency and hydration volume are recorded for clinician review.</p>
            </div>

            <div class="footer">
                Report generated by Voiding App. &copy; ${now.getFullYear()} Voiding App.
            </div>
        </body>
        </html>
    `;

    try {
        const { uri } = await Print.printToFileAsync({ html: htmlContent });

        const isMailAvailable = await MailComposer.isAvailableAsync();
        if (isMailAvailable) {
            await MailComposer.composeAsync({
                subject: 'Medical Health Report - ' + now.toLocaleDateString(),
                body: 'Attached is the medical-grade report generated from my recent health logs.',
                attachments: [uri],
            });
        } else {
            await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
        }
    } catch (error) {
        console.error('Error generating report:', error);
        throw error;
    }
};

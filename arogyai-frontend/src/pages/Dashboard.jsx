import React from 'react';

const user = {
    name: 'Nitish Sah',
    age: 21,
    gender: 'Male',
    bloodGroup: 'B+',
    phone: '+91 98765 43210',
    email: 'nitish.sah@arogyai.health',
    emergencyContact: {
        name: 'Arjit Tiwari',
        relation: 'Friend',
        phone: '+91 98700 11122',
    },
    insurance: 'Arogya Shield Premium',
    memberId: 'AR-2026-45129',
    lastUpdated: new Date().toLocaleDateString(),
};

const biomarkers = [
    { name: 'Blood Pressure', value: '126/84', unit: 'mmHg', status: 'warning', range: '90-120 / 60-80' },
    { name: 'Heart Rate', value: '74', unit: 'bpm', status: 'normal', range: '60-100' },
    { name: 'Glucose (Fasting)', value: '98', unit: 'mg/dL', status: 'normal', range: '70-100' },
    { name: 'HbA1c', value: '5.8', unit: '%', status: 'warning', range: '< 5.7' },
    { name: 'LDL Cholesterol', value: '112', unit: 'mg/dL', status: 'warning', range: '< 100' },
    { name: 'Oxygen Saturation', value: '98', unit: '%', status: 'normal', range: '95-100' },
];

const conditions = [
    { name: 'Pre-diabetes risk', severity: 'warning', note: 'Monitor carb intake and activity level.' },
    { name: 'Mild Hypertension', severity: 'warning', note: 'Continue low-sodium diet and regular checks.' },
];

const medications = [
    { id: 1, name: 'Metformin', dosage: '500 mg', schedule: 'After dinner', adherence: '92%' },
    { id: 2, name: 'Amlodipine', dosage: '5 mg', schedule: 'Morning', adherence: '96%' },
    { id: 3, name: 'Vitamin D3', dosage: '1000 IU', schedule: 'Daily', adherence: '88%' },
];

const appointments = [
    { id: 1, doctor: 'Dr. Riya Menon', date: '2026-03-29', time: '10:30 AM', type: 'Cardiology Follow-up' },
    { id: 2, doctor: 'Dr. Kabir Patel', date: '2026-04-03', time: '04:00 PM', type: 'Nutrition Consultation' },
];

const reports = [
    { id: 1, title: 'Comprehensive Blood Panel', date: '2026-03-18', status: 'Reviewed' },
    { id: 2, title: 'ECG Summary', date: '2026-03-12', status: 'Reviewed' },
    { id: 3, title: 'Lipid Profile', date: '2026-03-01', status: 'Pending Doctor Note' },
];

const healthGoals = [
    { label: 'Daily Steps', current: '8,200', target: '10,000' },
    { label: 'Sleep', current: '6h 45m', target: '7h 30m' },
    { label: 'Water Intake', current: '2.0 L', target: '2.5 L' },
];

const getStatusClass = (status) => {
    switch (status) {
        case 'normal':
            return 'bg-primary/15 text-primary';
        case 'warning':
            return 'bg-accent text-accent-foreground';
        case 'alert':
            return 'bg-destructive/15 text-destructive';
        default:
            return 'bg-muted text-muted-foreground';
    }
};

export default function Dashboard() {
    return (
        <main className="min-h-screen bg-background px-4 py-6 md:px-8 lg:px-10">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
                <header className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">ArogyAI Patient Dashboard</p>
                            <h1 className="text-2xl font-semibold text-card-foreground md:text-3xl">Welcome back, {user.name}</h1>
                        </div>
                        <p className="text-sm text-muted-foreground">Last updated: {user.lastUpdated}</p>
                    </div>
                </header>

                <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    <article className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
                        <h2 className="mb-4 text-lg font-semibold text-card-foreground">Patient Profile</h2>
                        <div className="grid grid-cols-1 gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                            <p><span className="font-medium text-card-foreground">Age:</span> {user.age}</p>
                            <p><span className="font-medium text-card-foreground">Gender:</span> {user.gender}</p>
                            <p><span className="font-medium text-card-foreground">Blood Group:</span> {user.bloodGroup}</p>
                            <p><span className="font-medium text-card-foreground">Phone:</span> {user.phone}</p>
                            <p><span className="font-medium text-card-foreground">Email:</span> {user.email}</p>
                            <p><span className="font-medium text-card-foreground">Insurance:</span> {user.insurance}</p>
                            <p className="sm:col-span-2"><span className="font-medium text-card-foreground">Member ID:</span> {user.memberId}</p>
                        </div>
                    </article>

                    <article className="rounded-2xl border border-border bg-card p-5">
                        <h2 className="mb-4 text-lg font-semibold text-card-foreground">Emergency Contact</h2>
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <p><span className="font-medium text-card-foreground">Name:</span> {user.emergencyContact.name}</p>
                            <p><span className="font-medium text-card-foreground">Relation:</span> {user.emergencyContact.relation}</p>
                            <p><span className="font-medium text-card-foreground">Phone:</span> {user.emergencyContact.phone}</p>
                        </div>
                    </article>
                </section>

                <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                    <article className="rounded-2xl border border-border bg-card p-5 xl:col-span-2">
                        <h2 className="mb-4 text-lg font-semibold text-card-foreground">Biomarkers</h2>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                            {biomarkers.map((marker) => (
                                <div key={marker.name} className="rounded-xl border border-border bg-background p-4">
                                    <div className="mb-2 flex items-center justify-between gap-2">
                                        <h3 className="text-sm font-medium text-card-foreground">{marker.name}</h3>
                                        <span className={`rounded-full px-2 py-1 text-xs font-medium ${getStatusClass(marker.status)}`}>
                                            {marker.status}
                                        </span>
                                    </div>
                                    <p className="text-xl font-semibold text-card-foreground">
                                        {marker.value} <span className="text-sm font-normal text-muted-foreground">{marker.unit}</span>
                                    </p>
                                    <p className="mt-1 text-xs text-muted-foreground">Normal: {marker.range}</p>
                                </div>
                            ))}
                        </div>
                    </article>

                    <article className="rounded-2xl border border-border bg-card p-5">
                        <h2 className="mb-4 text-lg font-semibold text-card-foreground">Active Conditions</h2>
                        <div className="space-y-3">
                            {conditions.map((condition) => (
                                <div key={condition.name} className="rounded-xl border border-border bg-background p-3">
                                    <div className="mb-1 flex items-center justify-between">
                                        <p className="text-sm font-medium text-card-foreground">{condition.name}</p>
                                        <span className={`rounded-full px-2 py-1 text-xs font-medium ${getStatusClass(condition.severity)}`}>
                                            {condition.severity}
                                        </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground">{condition.note}</p>
                                </div>
                            ))}
                        </div>
                    </article>
                </section>

                <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <article className="rounded-2xl border border-border bg-card p-5">
                        <h2 className="mb-4 text-lg font-semibold text-card-foreground">Medications</h2>
                        <div className="space-y-3">
                            {medications.map((med) => (
                                <div key={med.id} className="flex items-center justify-between rounded-xl border border-border bg-background p-3">
                                    <div>
                                        <p className="text-sm font-medium text-card-foreground">{med.name} • {med.dosage}</p>
                                        <p className="text-xs text-muted-foreground">{med.schedule}</p>
                                    </div>
                                    <p className="text-sm font-medium text-card-foreground">{med.adherence}</p>
                                </div>
                            ))}
                        </div>
                    </article>

                    <article className="rounded-2xl border border-border bg-card p-5">
                        <h2 className="mb-4 text-lg font-semibold text-card-foreground">Upcoming Appointments</h2>
                        <div className="space-y-3">
                            {appointments.map((apt) => (
                                <div key={apt.id} className="flex items-center justify-between rounded-xl border border-border bg-background p-3">
                                    <div>
                                        <p className="text-sm font-medium text-card-foreground">{apt.doctor}</p>
                                        <p className="text-xs text-muted-foreground">{apt.type}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-card-foreground">{apt.date}</p>
                                        <p className="text-xs text-muted-foreground">{apt.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </article>
                </section>

                <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <article className="rounded-2xl border border-border bg-card p-5">
                        <h2 className="mb-4 text-lg font-semibold text-card-foreground">Recent Reports</h2>
                        <div className="space-y-3">
                            {reports.map((report) => (
                                <div key={report.id} className="flex items-center justify-between rounded-xl border border-border bg-background p-3">
                                    <div>
                                        <p className="text-sm font-medium text-card-foreground">{report.title}</p>
                                        <p className="text-xs text-muted-foreground">{report.date}</p>
                                    </div>
                                    <span className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                                        {report.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </article>

                    <article className="rounded-2xl border border-border bg-card p-5">
                        <h2 className="mb-4 text-lg font-semibold text-card-foreground">Health Goals</h2>
                        <div className="space-y-3">
                            {healthGoals.map((goal) => (
                                <div key={goal.label} className="rounded-xl border border-border bg-background p-3">
                                    <div className="mb-1 flex items-center justify-between">
                                        <p className="text-sm font-medium text-card-foreground">{goal.label}</p>
                                        <p className="text-xs text-muted-foreground">Target: {goal.target}</p>
                                    </div>
                                    <p className="text-sm text-card-foreground">Current: {goal.current}</p>
                                </div>
                            ))}
                        </div>
                    </article>
                </section>

                <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <button className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
                        Log New Vitals
                    </button>
                    <button className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
                        Book Appointment
                    </button>
                    <button className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
                        View Health History
                    </button>
                    <button className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
                        Download Report
                    </button>
                </section>
            </div>
        </main>
    );
}
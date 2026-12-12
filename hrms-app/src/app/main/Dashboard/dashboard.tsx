
import {
  Users,
  UserCheck,
  CalendarDays,
  Building2,
  UserX,
  Clock,
  ArrowUpRight,
  ArrowRight,
  Plus,
  ClipboardList,
  UserPlus,
  CalendarCheck,
  Cake,
  BriefcaseBusiness,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Total Employees",
    value: "250",
    change: "+12 this month",
    icon: Users,
  },
  {
    title: "Present Today",
    value: "220",
    change: "88% attendance",
    icon: UserCheck,
  },
  {
    title: "On Leave",
    value: "15",
    change: "5 pending requests",
    icon: CalendarDays,
  },
  {
    title: "Departments",
    value: "8",
    change: "Across organization",
    icon: Building2,
  },
];

const attendance = [
  { day: "Mon", present: 85, absent: 15 },
  { day: "Tue", present: 92, absent: 8 },
  { day: "Wed", present: 78, absent: 22 },
  { day: "Thu", present: 90, absent: 10 },
  { day: "Fri", present: 88, absent: 12 },
  { day: "Sat", present: 65, absent: 35 },
  { day: "Sun", present: 0, absent: 0 },
];

const departments = [
  { name: "Human Resources", count: 25, percent: 10 },
  { name: "Information Technology", count: 65, percent: 26 },
  { name: "Sales & Marketing", count: 80, percent: 32 },
  { name: "Finance", count: 35, percent: 14 },
  { name: "Operations", count: 45, percent: 18 },
];

const leaveRequests = [
  {
    name: "Arun Kumar",
    department: "Information Technology",
    type: "Casual Leave",
    date: "12 Dec 2026",
    status: "Pending",
    initials: "AK",
  },
  {
    name: "Priya",
    department: "Human Resources",
    type: "Sick Leave",
    date: "13 Dec 2026",
    status: "Approved",
    initials: "PR",
  },
  {
    name: "Rahul",
    department: "Sales & Marketing",
    type: "Earned Leave",
    date: "14 Dec 2026",
    status: "Pending",
    initials: "RK",
  },
];

const activities = [
  {
    title: "New employee added",
    description: "Employee profile was created.",
    time: "Today",
    icon: UserPlus,
  },
  {
    title: "Leave request submitted",
    description: "A new leave request is awaiting approval.",
    time: "Today",
    icon: ClipboardList,
  },
  {
    title: "Attendance updated",
    description: "Daily attendance records updated.",
    time: "Yesterday",
    icon: CalendarCheck,
  },
];

const birthdays = [
  { name: "Priya", role: "HR Executive", date: "14 Dec", initials: "PR" },
  { name: "Arun Kumar", role: "Software Engineer", date: "16 Dec", initials: "AK" },
];

const quickActions = [
  { title: "Add Employee", href: "/employees/add", icon: UserPlus },
  { title: "Attendance", href: "/attendance", icon: CalendarCheck },
  { title: "Leave Requests", href: "/leave", icon: ClipboardList },
  { title: "Recruitment", href: "/recruitment", icon: BriefcaseBusiness },
];

export default function DashboardPage() {
  return (
    <div className="space-y-7 pb-6">

      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#5B4632]">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Welcome to RJ Groups HRMS. Here's your workforce overview.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-[#E5D8C5] bg-white px-4 py-2 text-sm text-[#5B4632] shadow-sm">
          <CalendarDays size={17} className="text-[#C8792C]" />
          <span>December 2026</span>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group rounded-xl border border-[#E9DFD1] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C8792C] hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#806B56]">
                  {item.title}
                </p>

                <div className="rounded-xl bg-[#F4D9A0]/40 p-3 transition group-hover:bg-[#C8792C]">
                  <Icon
                    size={22}
                    className="text-[#C8792C] transition group-hover:text-white"
                  />
                </div>
              </div>

              <h2 className="mt-4 text-3xl font-bold text-[#5B4632]">
                {item.value}
              </h2>

              <p className="mt-2 flex items-center gap-1 text-xs text-[#9A7955]">
                <TrendingUp size={14} className="text-[#C8792C]" />
                {item.change}
              </p>
            </div>
          );
        })}
      </section>

      {/* Analytics Section */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* Attendance Chart */}
        <div className="rounded-xl border border-[#E9DFD1] bg-white p-5 shadow-sm xl:col-span-2">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-[#5B4632]">
                Attendance Overview
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Weekly employee attendance percentage
              </p>
            </div>

            <span className="rounded-lg bg-[#F4D9A0]/40 px-3 py-2 text-xs font-semibold text-[#8C5C29]">
              This Week
            </span>
          </div>

          <div className="mb-4 flex items-center gap-5 text-xs">
            <span className="flex items-center gap-2 text-gray-500">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#C8792C]" />
              Present
            </span>
            <span className="flex items-center gap-2 text-gray-500">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#EADCC7]" />
              Absent
            </span>
          </div>

          <div className="flex h-52 items-end justify-around gap-3 border-b border-gray-100 pb-2">
            {attendance.map((item) => (
              <div
                key={item.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <div className="flex h-full w-full max-w-10 items-end overflow-hidden rounded-t-md bg-[#F5F0E8]">
                  <div
                    className="w-full rounded-t-sm bg-[#C8792C] transition-all hover:bg-[#A95E20]"
                    style={{ height: `${item.present}%` }}
                    title={`Present: ${item.present}%`}
                  />
                </div>
                <span className="text-xs text-gray-500">
                  {item.day}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-gray-500">Average attendance</p>
              <p className="mt-1 text-xl font-bold text-[#5B4632]">
                83%
              </p>
            </div>

            <div className="rounded-lg bg-[#F4D9A0]/30 px-3 py-2 text-xs text-[#8C5C29]">
              Weekly overview
            </div>
          </div>
        </div>

        {/* Department Overview */}
        <div className="rounded-xl border border-[#E9DFD1] bg-white p-5 shadow-sm">
          <h2 className="font-bold text-[#5B4632]">
            Department Overview
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Employee distribution
          </p>

          <div className="my-6 flex justify-center">
            <div
              className="relative flex h-40 w-40 items-center justify-center rounded-full"
              style={{
                background:
                  "conic-gradient(#C8792C 0% 10%, #E3B96F 10% 36%, #8B6545 36% 68%, #D8C3A5 68% 82%, #A95E20 82% 100%)",
              }}
            >
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-bold text-[#5B4632]">250</span>
                <span className="text-xs text-gray-500">Employees</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {departments.map((dept, index) => (
              <div key={dept.name}>
                <div className="mb-1 flex justify-between gap-2 text-xs">
                  <span className="text-gray-600">{dept.name}</span>
                  <span className="font-semibold text-[#5B4632]">
                    {dept.count}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#F1EADF]">
                  <div
                    className="h-full rounded-full bg-[#C8792C]"
                    style={{ width: `${dept.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leave Requests and Right Column */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* Leave Requests */}
        <div className="overflow-hidden rounded-xl border border-[#E9DFD1] bg-white shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between border-b border-[#F0E9DF] p-5">
            <div>
              <h2 className="font-bold text-[#5B4632]">
                Recent Leave Requests
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Employee leave applications
              </p>
            </div>

            <a
              href="/leave"
              className="flex items-center gap-1 text-xs font-semibold text-[#C8792C] hover:text-[#5B4632]"
            >
              View All <ArrowRight size={14} />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left text-sm">
              <thead className="bg-[#F8F5F0] text-xs text-[#806B56]">
                <tr>
                  <th className="px-5 py-3 font-semibold">Employee</th>
                  <th className="px-5 py-3 font-semibold">Leave Type</th>
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0E9DF]">
                {leaveRequests.map((item) => (
                  <tr key={item.name} className="hover:bg-[#FCFAF7]">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4D9A0]/50 text-xs font-bold text-[#8C5C29]">
                          {item.initials}
                        </div>
                        <div>
                          <p className="font-semibold text-[#5B4632]">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {item.department}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.type}
                    </td>

                    <td className="px-5 py-4 text-gray-500">
                      {item.date}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.status === "Approved"
                            ? "bg-green-50 text-green-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-5">

          {/* Quick Actions */}
          <div className="rounded-xl border border-[#E9DFD1] bg-white p-5 shadow-sm">
            <h2 className="font-bold text-[#5B4632]">
              Quick Actions
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {quickActions.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    className="flex flex-col items-center justify-center gap-2 rounded-xl border border-[#E9DFD1] bg-[#FCFAF7] p-4 text-center transition hover:border-[#C8792C] hover:bg-[#F4D9A0]/30"
                  >
                    <Icon size={23} className="text-[#C8792C]" />
                    <span className="text-xs font-semibold text-[#5B4632]">
                      {item.title}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Birthdays */}
          <div className="rounded-xl border border-[#E9DFD1] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Cake size={19} className="text-[#C8792C]" />
              <h2 className="font-bold text-[#5B4632]">
                Upcoming Birthdays
              </h2>
            </div>

            <div className="mt-4 space-y-4">
              {birthdays.map((person) => (
                <div
                  key={person.name}
                  className="flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4D9A0]/50 text-xs font-bold text-[#8C5C29]">
                      {person.initials}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#5B4632]">
                        {person.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {person.role}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-lg bg-[#F4D9A0]/30 px-2 py-1 text-xs font-semibold text-[#8C5C29]">
                    {person.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="rounded-xl border border-[#E9DFD1] bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-[#5B4632]">
              Recent Activities
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Latest updates in your HRMS
            </p>
          </div>
          <ArrowUpRight size={19} className="text-[#C8792C]" />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {activities.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-lg bg-[#FCFAF7] p-4"
              >
                <div className="rounded-lg bg-[#F4D9A0]/50 p-2">
                  <Icon size={19} className="text-[#C8792C]" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#5B4632]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.description}
                  </p>
                  <p className="mt-2 text-xs text-[#A17A4B]">
                    {item.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}

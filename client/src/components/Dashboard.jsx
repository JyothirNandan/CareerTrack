import { Link } from 'react-router-dom';
import ApplicationTable from './ApplicationTable';
import StatisticsCard from './StatisticsCard';

export default function Dashboard({ stats, onDelete }) {
  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatisticsCard label="Total applications" value={stats.total} tone="total" />
        <StatisticsCard label="Applied" value={stats.applied} tone="applied" />
        <StatisticsCard label="Interview" value={stats.interview} tone="interview" />
        <StatisticsCard label="Selected" value={stats.selected} tone="selected" />
        <StatisticsCard label="Rejected" value={stats.rejected} tone="rejected" />
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-ink">Recent applications</h2>
            <p className="text-sm text-muted">The latest five records added to CareerTrack.</p>
          </div>
          <Link to="/applications" className="text-sm font-medium text-brand hover:text-[#1e4d7b]">View all</Link>
        </div>
        <ApplicationTable
          applications={stats.recent}
          onDelete={onDelete}
          emptyTitle="No applications yet"
          emptyBody="Add your first application to start tracking interviews and outcomes."
          emptyAction={<Link to="/applications/new" className="btn-primary mt-5">Add application</Link>}
        />
      </section>
    </div>
  );
}

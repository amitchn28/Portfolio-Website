import React, { useState, useEffect } from 'react';
import { adminApi } from '../services/api';
import {
  FolderGit2,
  Mail,
  Eye,
  FileDown,
  Clock,
  Activity,
  ArrowUpRight,
  RefreshCw,
} from 'lucide-react';

interface OverviewProps {
  onNavigate: (tab: string) => void;
}

export const OverviewView: React.FC<OverviewProps> = ({ onNavigate }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchOverview = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getDashboardOverview();
      setData(res);
    } catch (err) {
      console.error('Failed to fetch dashboard metrics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const stats = data?.stats || {
    totalProjects: 0,
    publishedProjects: 0,
    unreadMessages: 0,
    totalMessages: 0,
    totalSkills: 0,
    totalArticles: 0,
    totalVisitors: 0,
    resumeDownloads: 0,
  };

  const recentMessages = data?.recentMessages || [];
  const recentAuditLogs = data?.recentAuditLogs || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F7] font-display tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs sm:text-sm text-[#A1AAB5] mt-1">
            Real-time telemetry and PostgreSQL-backed records for your portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchOverview}
          disabled={loading}
          className="self-start sm:self-auto px-3.5 py-2 rounded-lg bg-[#13171D] hover:bg-[#1A2028] border border-[#29313B] text-xs font-medium text-[#F3F5F7] inline-flex items-center gap-2 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#8792FF] ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Telemetry</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl p-5 bg-[#13171D] border border-[#29313B]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#A1AAB5]">Total Visitors</span>
            <Eye className="w-4 h-4 text-[#8792FF]" />
          </div>
          <div className="mt-3 text-2xl font-bold text-[#F3F5F7] font-mono">
            {stats.totalVisitors}
          </div>
          <p className="text-[11px] text-[#A1AAB5] mt-1">Recorded page views</p>
        </div>

        <div
          onClick={() => onNavigate('projects')}
          className="rounded-xl p-5 bg-[#13171D] border border-[#29313B] hover:border-[#A1AAB5]/50 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#A1AAB5]">Projects Live</span>
            <FolderGit2 className="w-4 h-4 text-[#8792FF]" />
          </div>
          <div className="mt-3 text-2xl font-bold text-[#F3F5F7] font-mono">
            {stats.publishedProjects}{' '}
            <span className="text-sm font-sans text-[#A1AAB5] font-normal">/ {stats.totalProjects}</span>
          </div>
          <p className="text-[11px] text-[#A1AAB5] mt-1">Flagship QAI-OLI active</p>
        </div>

        <div
          onClick={() => onNavigate('contact')}
          className="rounded-xl p-5 bg-[#13171D] border border-[#29313B] hover:border-[#A1AAB5]/50 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#A1AAB5]">Unread Inquiries</span>
            <Mail className="w-4 h-4 text-[#8792FF]" />
          </div>
          <div className="mt-3 text-2xl font-bold text-[#F3F5F7] font-mono flex items-center gap-2">
            <span>{stats.unreadMessages}</span>
            {stats.unreadMessages > 0 && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#8792FF]/15 text-[#8792FF]">
                New
              </span>
            )}
          </div>
          <p className="text-[11px] text-[#A1AAB5] mt-1">{stats.totalMessages} total received</p>
        </div>

        <div
          onClick={() => onNavigate('resume')}
          className="rounded-xl p-5 bg-[#13171D] border border-[#29313B] hover:border-[#A1AAB5]/50 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#A1AAB5]">Resume Downloads</span>
            <FileDown className="w-4 h-4 text-[#8792FF]" />
          </div>
          <div className="mt-3 text-2xl font-bold text-[#F3F5F7] font-mono">
            {stats.resumeDownloads}
          </div>
          <p className="text-[11px] text-[#A1AAB5] mt-1">Tracked CV downloads</p>
        </div>
      </div>

      {/* Flagship Research Card */}
      <div className="p-6 rounded-xl bg-[#13171D] border border-[#29313B] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-[11px] font-mono text-[#8792FF] uppercase tracking-wider">
              Flagship Project Synchronized
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-[#F3F5F7]">
            Oral Lesion Image Classification and Risk Evaluation (QAI-OLI)
          </h3>
          <p className="text-xs text-[#A1AAB5]">
            Live deployment at <span className="text-[#F3F5F7] font-mono">qai-oli.vercel.app</span> with dual deep backbones &amp; 8-qubit VQC.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="https://qai-oli.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-[#8792FF] hover:bg-[#727FF5] text-[#0B0D10] font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="px-4 py-2 rounded-lg bg-[#1A2028] hover:bg-[#222933] text-[#F3F5F7] border border-[#29313B] text-xs font-medium transition-colors"
          >
            Manage Project
          </button>
        </div>
      </div>

      {/* Recent Inquiries & Audit Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-[#13171D] border border-[#29313B] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#29313B]">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#8792FF]" />
              <h3 className="text-xs font-mono font-semibold text-[#F3F5F7] uppercase tracking-wider">
                Recent Inquiries
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-xs text-[#8792FF] hover:underline font-medium inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {recentMessages.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#A1AAB5] font-mono">
              No contact inquiries submitted yet.
            </div>
          ) : (
            <div className="space-y-2.5">
              {recentMessages.map((msg: any) => (
                <div
                  key={msg.id}
                  onClick={() => onNavigate('contact')}
                  className="p-3.5 rounded-lg bg-[#0B0D10] border border-[#29313B] hover:border-[#A1AAB5]/40 transition-colors cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F3F5F7]">{msg.name}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                        msg.status === 'UNREAD'
                          ? 'bg-[#8792FF]/15 text-[#8792FF]'
                          : 'bg-[#1A2028] text-[#A1AAB5]'
                      }`}
                    >
                      {msg.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#A1AAB5] line-clamp-1">{msg.message}</p>
                  <div className="text-[10px] text-[#A1AAB5]/70 font-mono flex items-center gap-2">
                    <span>{msg.email}</span>
                    <span>&bull;</span>
                    <span>{new Date(msg.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl bg-[#13171D] border border-[#29313B] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#29313B]">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <h3 className="text-xs font-mono font-semibold text-[#F3F5F7] uppercase tracking-wider">
                Database Audit Trail
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              className="text-xs text-[#8792FF] hover:underline font-medium inline-flex items-center gap-1"
            >
              <span>Telemetry</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {recentAuditLogs.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#A1AAB5] font-mono">
              No administrative actions logged yet.
            </div>
          ) : (
            <div className="space-y-2.5">
              {recentAuditLogs.map((log: any) => (
                <div
                  key={log.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-[#0B0D10] border border-[#29313B]"
                >
                  <Clock className="w-3.5 h-3.5 text-[#A1AAB5] mt-0.5 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-medium text-[#F3F5F7] truncate">
                        {log.action}
                      </span>
                      <span className="text-[10px] font-mono text-[#A1AAB5] shrink-0">
                        {new Date(log.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A1AAB5] truncate mt-0.5">
                      {log.entity} &bull; {log.user?.name || 'System'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

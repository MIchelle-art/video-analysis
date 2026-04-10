import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Video } from '../types';

export interface Report {
  id: string;
  title: string;
  created_at: string;
  videos: Video[];
  common_factors: string[];
  ai_summary: string;
}

interface ReportState {
  reports: Report[];
  addReport: (report: Report) => void;
  deleteReport: (id: string) => void;
}

export const useReportStore = create<ReportState>()(
  persist(
    (set) => ({
      reports: [],
      addReport: (report) => set((state) => ({ reports: [report, ...state.reports] })),
      deleteReport: (id) => set((state) => ({ reports: state.reports.filter((r) => r.id !== id) })),
    }),
    {
      name: 'senma-reports-storage',
    }
  )
);
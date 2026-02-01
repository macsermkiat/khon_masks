"use client";

import { useEffect, useState } from "react";
import { DataTable } from "@/components/admin/data-table";
import { subjectLabels, type ContactFormData } from "@/lib/validations/contact";

interface InquirySummary {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<InquirySummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Inquiries will come from DB once it's seeded.
    // For now, show empty state.
    setLoading(false);
  }, []);

  const columns = [
    {
      key: "status",
      header: "",
      className: "w-8",
      render: (inquiry: InquirySummary) => (
        <span
          className={`w-2 h-2 rounded-full inline-block ${
            inquiry.read ? "bg-khon-ivory/20" : "bg-khon-gold"
          }`}
        />
      ),
    },
    {
      key: "name",
      header: "Name",
      render: (inquiry: InquirySummary) => (
        <span className="font-medium text-khon-ivory">{inquiry.name}</span>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (inquiry: InquirySummary) => (
        <span className="text-khon-ivory/50">{inquiry.email}</span>
      ),
    },
    {
      key: "subject",
      header: "Subject",
      render: (inquiry: InquirySummary) => (
        <span className="text-khon-ivory/70">
          {subjectLabels[inquiry.subject as ContactFormData["subject"]] ??
            inquiry.subject}
        </span>
      ),
    },
    {
      key: "message",
      header: "Message",
      render: (inquiry: InquirySummary) => (
        <span className="text-khon-ivory/40 truncate max-w-xs block">
          {inquiry.message.length > 80
            ? `${inquiry.message.slice(0, 80)}...`
            : inquiry.message}
        </span>
      ),
    },
    {
      key: "date",
      header: "Date",
      render: (inquiry: InquirySummary) => (
        <span className="text-khon-ivory/50">
          {new Date(inquiry.createdAt).toLocaleDateString()}
        </span>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-32 bg-khon-dark-surface rounded" />
        <div className="h-64 bg-khon-dark-surface rounded" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-khon-ivory">Inquiries</h1>
        <p className="text-sm text-khon-ivory/40 mt-1">
          Contact form submissions from customers
        </p>
      </div>

      <div className="bg-khon-dark-surface rounded border border-khon-gold/10">
        <DataTable
          columns={columns}
          data={inquiries}
          keyExtractor={(i) => i.id}
          emptyMessage="No inquiries yet. Messages from the contact form will appear here."
        />
      </div>
    </div>
  );
}

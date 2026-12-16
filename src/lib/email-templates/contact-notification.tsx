import React from "react";
import { Body, Container, Head, Heading, Html, Preview, Section, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { brand, card, container, h1, label, main, text, value } from "./styles";

interface Props {
  name?: string; businessName?: string; businessType?: string; employeeCount?: number;
  email?: string; phone?: string; meetingType?: string; address?: string; message?: string;
  task?: string; example?: string; source?: string;
}

// Blank details are left out entirely, so a three-answer request shows three rows.
const Field = ({ title, children }: { title: string; children?: React.ReactNode }) =>
  children ? (<><Text style={label}>{title}</Text><Text style={value}>{children}</Text></>) : null;

const Email = (p: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New review request from {p.name || "a visitor"}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>CAMELTECH</Text>
        <Heading style={h1}>New review request</Heading>
        <Text style={text}>Reply to this email to answer {p.name || "them"} directly and find a time.</Text>
        <Section style={card}>
          <Field title="Name">{p.name}</Field>
          <Field title="Email">{p.email}</Field>
          <Field title="Task that takes the most time">{p.task}</Field>
          <Field title="Example they were viewing">{p.example}</Field>
          <Field title="Source">{p.source && p.source !== "unknown" ? p.source : ""}</Field>
          <Field title="Business">{p.businessName}</Field>
          <Field title="Business type">{p.businessType}</Field>
          <Field title="Employees">{p.employeeCount}</Field>
          <Field title="Phone">{p.phone}</Field>
          <Field title="Meeting">{p.meetingType}</Field>
          <Field title="Address">{p.address}</Field>
          <Field title="What they need help with">{p.message}</Field>
        </Section>
      </Container>
    </Body>
  </Html>
);

export const template = {
  component: Email,
  subject: (d) => `New review request from ${d["name"] || "the website"}`,
  displayName: "New review request alert",
  to: "grady@cameltech.ai",
  previewData: { name: "Maria Lopez", email: "maria@example.com", task: "Every Friday I copy orders from three spreadsheets into one report.", example: "reports" },
} satisfies TemplateEntry;

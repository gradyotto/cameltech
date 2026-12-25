import React from "react";
import { Body, Container, Head, Heading, Html, Preview, Section, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { brand, card, container, h1, label, main, text, value } from "./styles";

interface Props {
  name?: string; businessName?: string; businessType?: string; employeeCount?: number;
  email?: string; phone?: string; meetingType?: string; address?: string; message?: string; interest?: string;
}

const Field = ({ title, children }: { title: string; children?: React.ReactNode }) =>
  children ? (<><Text style={label}>{title}</Text><Text style={value}>{children}</Text></>) : null;

const Email = (p: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New inquiry from {p.name || "a visitor"}{p.businessName ? ` at ${p.businessName}` : ""}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>CAMELTECH</Text>
        <Heading style={h1}>New contact form submission</Heading>
        <Text style={text}>Reply to this email to answer {p.name || "them"} directly.</Text>
        <Section style={card}>
          <Field title="Service interest">{p.interest}</Field>
          <Field title="Name">{p.name}</Field>
          <Field title="Business">{p.businessName}</Field>
          <Field title="Business type">{p.businessType}</Field>
          <Field title="Employees">{p.employeeCount}</Field>
          <Field title="Email">{p.email}</Field>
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
  subject: (d) => `New inquiry from ${d["name"] || "the website"}${d["businessName"] ? ` (${d["businessName"]})` : ""}`,
  displayName: "New inquiry alert",
  to: "grady@cameltech.ai",
  previewData: { name: "Maria Lopez", businessName: "Desert Bloom Bakery", businessType: "Bakery", employeeCount: 8, email: "maria@example.com", phone: "602-555-0142", meetingType: "In person", address: "123 Roosevelt St, Phoenix, AZ", message: "We spend hours every week on catering orders by email." },
} satisfies TemplateEntry;

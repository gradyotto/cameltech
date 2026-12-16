import React from "react";
import { Body, Button, Container, Head, Heading, Html, Preview, Section, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { brand, card, container, h1, label, main, text, value } from "./styles";

interface Props {
  taskLabel?: string; people?: number; hoursPerWeek?: number; hourlyCost?: string; automatedPercent?: number;
  hours?: string; days?: string; laborValue?: string; steps?: string[]; assumptions?: string[];
}

const button = { backgroundColor: "#195fac", color: "#ffffff", borderRadius: "24px", padding: "12px 22px", fontSize: "15px", fontWeight: 700, textDecoration: "none" };

const Email = (p: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Your estimate and a three-step test you can run this week</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>CAMELTECH</Text>
        <Heading style={h1}>Your workflow plan</Heading>
        <Text style={text}>Here’s the estimate you built on cameltech.ai, plus a small test you can run on your own.</Text>
        <Section style={card}>
          <Text style={label}>Task</Text><Text style={value}>{p.taskLabel}</Text>
          <Text style={label}>Your numbers</Text>
          <Text style={value}>{p.people} people · {p.hoursPerWeek} hours each per week · {p.hourlyCost} per hour · {p.automatedPercent}% of those hours saved</Text>
          <Text style={label}>Estimate for one year</Text>
          <Text style={value}>{p.hours} hours recovered, about {p.days} eight-hour workdays, worth roughly {p.laborValue} in staff time.</Text>
        </Section>
        <Heading as="h2" style={{ ...h1, fontSize: "18px", margin: "24px 0 8px" }}>Assumptions</Heading>
        {(p.assumptions ?? []).map((line) => <Text key={line} style={text}>• {line}</Text>)}
        <Heading as="h2" style={{ ...h1, fontSize: "18px", margin: "24px 0 8px" }}>A three-step test</Heading>
        {(p.steps ?? []).map((line, i) => <Text key={line} style={text}>{i + 1}. {line}</Text>)}
        <Section style={{ margin: "24px 0 8px" }}>
          <Button href="https://cameltech.ai/review" style={button}>Review this with Grady</Button>
        </Section>
        <Text style={{ ...text, color: "#6b7280", fontSize: "13px" }}>You received this because you asked for your plan on cameltech.ai.</Text>
      </Container>
    </Body>
  </Html>
);

export const template = {
  component: Email,
  subject: "Your CamelTech workflow plan",
  displayName: "Workflow plan",
  previewData: {
    taskLabel: "Following up on inquiries", people: 3, hoursPerWeek: 5, hourlyCost: "$30", automatedPercent: 70,
    hours: "546", days: "68.3", laborValue: "$16,380",
    steps: ["Count quote requests for one week and time five replies.", "Draft replies for five sample requests without sending them.", "Compare review time with your baseline and check for missing details."],
    assumptions: ["Based on 52 weeks a year."],
  },
} satisfies TemplateEntry;

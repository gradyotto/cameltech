import React from "react";
import { Body, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { brand, container, h1, main, text } from "./styles";

interface Props { name?: string }

const Email = ({ name }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Your request is in. Grady will email you to find a time.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>CAMELTECH</Text>
        <Heading style={h1}>{name ? `Thanks, ${name}. Your request is in.` : "Thanks, your request is in."}</Heading>
        <Text style={text}>Grady will email you to find a time for your free 30-minute review.</Text>
        <Text style={text}>This is a request, so nothing is on the calendar yet. If it helps, bring one example of the task you’d like to stop doing by hand.</Text>
        <Text style={text}>— CamelTech, Phoenix, AZ</Text>
      </Container>
    </Body>
  </Html>
);

export const template = {
  component: Email,
  subject: "Your CamelTech review request is in",
  displayName: "Review request confirmation",
  previewData: { name: "Maria" },
} satisfies TemplateEntry;

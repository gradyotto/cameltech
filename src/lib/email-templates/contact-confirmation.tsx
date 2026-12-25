import React from "react";
import { Body, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { brand, container, h1, main, text } from "./styles";

interface Props { name?: string; interest?: string; message?: string }

const Email = ({ name, interest, message }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Thanks for reaching out to CamelTech</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>CAMELTECH</Text>
        <Heading style={h1}>{name ? `Thanks, ${name}!` : "Thanks for reaching out!"}</Heading>
        <Text style={text}>We got your message and we're looking forward to learning about your business.</Text>
        <Text style={text}>Grady will email you to find a time for your free 30-minute consultation — in person around Phoenix or by video.</Text>
        <Text style={text}>— Grady, CamelTech</Text>
        {interest && <Text style={text}>Your interest: {interest}</Text>}
        {message && <Text style={text}>Your goal: {message}</Text>}
      </Container>
    </Body>
  </Html>
);

export const template = {
  component: Email,
  subject: "Thanks for reaching out to CamelTech",
  displayName: "Contact confirmation",
  previewData: { name: "Maria" },
} satisfies TemplateEntry;

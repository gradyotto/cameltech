import React from "react";
import { Body, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { brand, container, h1, main, text } from "./styles";

interface Props { name?: string }

const Email = ({ name }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Thanks for reaching out to CamelTech</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>CAMELTECH</Text>
        <Heading style={h1}>{name ? `Thanks, ${name}!` : "Thanks for reaching out!"}</Heading>
        <Text style={text}>We got your message and we're looking forward to learning about your business.</Text>
        <Text style={text}>Someone from our Phoenix team will be in touch soon to find a time to talk — no pressure, just a friendly conversation.</Text>
        <Text style={text}>— The CamelTech team</Text>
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

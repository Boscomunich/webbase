import * as React from "react";

interface EmailTemplateProps {
  name: string;
  email: string;
  message: string;
}

export function EmailTemplate({ name, email, message }: EmailTemplateProps) {
  return (
    <div>
      <h1>Hi I am, {name}!</h1>
      <h2>My email is, {email}</h2>
      <p>{message}</p>
    </div>
  );
}

export async function handler(event) {
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "text/xml"
    },
    body: `
<Response>
  <Say voice="alice">Bienvenido a mebe13</Say>
  <Gather numDigits="1" action="/.netlify/functions/handle">
    <Say>Presiona 1 para continuar</Say>
  </Gather>
</Response>
`
  };
}
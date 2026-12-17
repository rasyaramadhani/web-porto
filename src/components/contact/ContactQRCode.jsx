import { QRCodeSVG } from "qrcode.react";

export default function ContactQRCode({ contact }) {
  return (
    <QRCodeSVG
      className="contact-qr"
      value={contact.url}
      title={`Scan to open ${contact.name}`}
      size={156}
      marginSize={4}
      level="M"
      bgColor="#ffffff"
      fgColor="#000000"
    />
  );
}

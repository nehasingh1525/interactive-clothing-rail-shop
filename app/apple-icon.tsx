import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141413",
          borderRadius: 40,
          padding: 16,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid rgba(250, 249, 246, 0.18)",
            borderRadius: 28,
          }}
        >
          <svg
            width="116"
            height="116"
            viewBox="0 0 40 40"
            fill="none"
          >
            <path
              d="M20 11.5V9.8C20 7.9 21.5 6.8 23.1 7.6C24.1 8.1 24.4 9.2 23.7 10.1"
              stroke="#FAF9F6"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M9.5 19.2L19.1 13.5C19.7 13.15 20.3 13.15 20.9 13.5L30.5 19.2"
              stroke="#FAF9F6"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7.5 22.5H32.5"
              stroke="#FAF9F6"
              strokeOpacity="0.45"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M12.5 31L15.4 24.5L18.3 31M13.5 29H17.3"
              stroke="#FAF9F6"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="20.6" cy="27.8" r="1" fill="#FAF9F6" fillOpacity="0.72" />
            <path
              d="M23.2 31V24.5H26.1C27.2 24.5 27.9 25.15 27.9 26.2C27.9 27.25 27.2 27.9 26.1 27.9H23.2M25.7 27.9L28 31"
              stroke="#FAF9F6"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    ),
    { ...size },
  );
}

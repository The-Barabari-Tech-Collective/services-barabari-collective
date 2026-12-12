// Icon shapes from Lucide (https://lucide.dev), ISC License, Copyright (c) Lucide Contributors.
// Copied as plain data so icons render on the server with no client JavaScript,
// and inside generated preview images.

export type IconNode = [tag: "path" | "circle" | "rect" | "line" | "polyline" | "polygon" | "ellipse", attrs: Record<string, string>][];

export const serviceIconNodes: Record<string, IconNode> = {
  "branding": [
    [
      "path",
      {
        "d": "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"
      }
    ],
    [
      "circle",
      {
        "cx": "13.5",
        "cy": "6.5",
        "r": ".5",
        "fill": "currentColor"
      }
    ],
    [
      "circle",
      {
        "cx": "17.5",
        "cy": "10.5",
        "r": ".5",
        "fill": "currentColor"
      }
    ],
    [
      "circle",
      {
        "cx": "6.5",
        "cy": "12.5",
        "r": ".5",
        "fill": "currentColor"
      }
    ],
    [
      "circle",
      {
        "cx": "8.5",
        "cy": "7.5",
        "r": ".5",
        "fill": "currentColor"
      }
    ]
  ],
  "web-design": [
    [
      "rect",
      {
        "width": "18",
        "height": "7",
        "x": "3",
        "y": "3",
        "rx": "1"
      }
    ],
    [
      "rect",
      {
        "width": "9",
        "height": "7",
        "x": "3",
        "y": "14",
        "rx": "1"
      }
    ],
    [
      "rect",
      {
        "width": "5",
        "height": "7",
        "x": "16",
        "y": "14",
        "rx": "1"
      }
    ]
  ],
  "web-development": [
    [
      "path",
      {
        "d": "m18 16 4-4-4-4"
      }
    ],
    [
      "path",
      {
        "d": "m6 8-4 4 4 4"
      }
    ],
    [
      "path",
      {
        "d": "m14.5 4-5 16"
      }
    ]
  ],
  "mobile-app-development": [
    [
      "rect",
      {
        "x": "6",
        "y": "2",
        "width": "12",
        "height": "20",
        "rx": "2",
        "ry": "2"
      }
    ],
    [
      "path",
      {
        "d": "M12 18h.01"
      }
    ]
  ],
  "open-source-development": [
    [
      "circle",
      {
        "cx": "12",
        "cy": "18",
        "r": "3"
      }
    ],
    [
      "circle",
      {
        "cx": "6",
        "cy": "6",
        "r": "3"
      }
    ],
    [
      "circle",
      {
        "cx": "18",
        "cy": "6",
        "r": "3"
      }
    ],
    [
      "path",
      {
        "d": "M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"
      }
    ],
    [
      "path",
      {
        "d": "M12 12v3"
      }
    ]
  ],
  "it-consulting": [
    [
      "circle",
      {
        "cx": "12",
        "cy": "12",
        "r": "10"
      }
    ],
    [
      "path",
      {
        "d": "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"
      }
    ]
  ],
  "support-and-maintenance": [
    [
      "path",
      {
        "d": "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"
      }
    ]
  ],
  "ui-ux-design": [
    [
      "path",
      {
        "d": "m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18"
      }
    ],
    [
      "path",
      {
        "d": "M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z"
      }
    ],
    [
      "path",
      {
        "d": "m3 3 6.586 6.586"
      }
    ],
    [
      "circle",
      {
        "cx": "11",
        "cy": "11",
        "r": "2"
      }
    ]
  ],
  "custom-software-development": [
    [
      "path",
      {
        "d": "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"
      }
    ]
  ],
  "ecommerce-solutions": [
    [
      "path",
      {
        "d": "m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"
      }
    ],
    [
      "path",
      {
        "d": "M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"
      }
    ],
    [
      "circle",
      {
        "cx": "18",
        "cy": "20",
        "r": "2"
      }
    ],
    [
      "circle",
      {
        "cx": "8",
        "cy": "20",
        "r": "2"
      }
    ]
  ],
  "cloud-infrastructure": [
    [
      "path",
      {
        "d": "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"
      }
    ]
  ],
  "automation-and-integration": [
    [
      "rect",
      {
        "width": "8",
        "height": "8",
        "x": "3",
        "y": "3",
        "rx": "2"
      }
    ],
    [
      "path",
      {
        "d": "M7 11v4a2 2 0 0 0 2 2h4"
      }
    ],
    [
      "rect",
      {
        "width": "8",
        "height": "8",
        "x": "13",
        "y": "13",
        "rx": "2"
      }
    ]
  ],
  "social-media-and-content": [
    [
      "path",
      {
        "d": "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"
      }
    ],
    [
      "path",
      {
        "d": "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"
      }
    ],
    [
      "path",
      {
        "d": "M8 6v8"
      }
    ]
  ]
};

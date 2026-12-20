export const ampStyles = `
  :root{font-family:Arial,sans-serif;color:#1c2722;background:#f8faf9}
  *{box-sizing:border-box}
  body{margin:0;line-height:1.65}
  a{color:#155c43}
  .site-header,main,footer{width:min(100% - 2rem,72rem);margin-inline:auto}
  .site-header{padding:1rem 0;border-bottom:1px solid #dce5df}
  .brand{display:flex;align-items:center;gap:.75rem;font-weight:700;text-decoration:none}
  nav{display:flex;flex-wrap:wrap;gap:1rem;margin-top:1rem}
  main{padding-block:2rem}
  article{max-width:52rem;margin:auto}
  h1{font-size:clamp(2rem,6vw,3rem);line-height:1.15}
  h2{margin-top:2rem}
  .lead{font-size:1.2rem}
  .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:1rem;padding:0;list-style:none}
  .cards li,section,.notice{padding:1rem;border:1px solid #dce5df;border-radius:.75rem;background:#fff}
  .status{font-size:.875rem;font-weight:700;color:#705000}
  .notice{margin-block:1.5rem;background:#fff8e5}
  .full-site{margin-top:2rem}
  footer{padding:1.5rem 0;border-top:1px solid #dce5df;font-size:.9rem}
`;

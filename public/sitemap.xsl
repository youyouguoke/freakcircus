<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html>
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>Sitemap — Freak Circus Hub</title>
        <style>
          body { background:#09090d; color:#e8e4da; font-family:'Segoe UI',system-ui,sans-serif; margin:0; padding:2rem; }
          h1 { font-size:1.3rem; letter-spacing:0.12em; margin:0 0 0.25rem; }
          h1 .dim { color:#8a8578; font-weight:400; }
          p.meta { color:#8a8578; font-size:0.8rem; margin:0 0 1.5rem; }
          table { border-collapse:collapse; width:100%; font-size:0.8rem; }
          th { text-align:left; color:#c92a2a; font-size:0.65rem; letter-spacing:0.15em; text-transform:uppercase;
               padding:0.5rem 0.75rem; border-bottom:1px solid #2a2935; }
          td { padding:0.45rem 0.75rem; border-bottom:1px solid #1c1b24; vertical-align:top; }
          tr:hover td { background:#111017; }
          a { color:#e8e4da; text-decoration:none; word-break:break-all; }
          a:hover { color:#c92a2a; }
          .lang { display:inline-block; background:#1c1b24; border:1px solid #2a2935; color:#8a8578;
                  font-size:0.6rem; padding:0.1rem 0.35rem; margin:0 0.15rem 0.15rem 0; border-radius:3px; }
          .lang.current { background:#c92a2a; color:#09090d; border-color:#c92a2a; font-weight:700; }
          td.num { color:#8a8578; white-space:nowrap; }
        </style>
      </head>
      <body>
        <h1>FREAK CIRCUS HUB <span class="dim">/ sitemap.xml</span></h1>
        <p class="meta">
          <xsl:value-of select="count(s:urlset/s:url)"/> URLs · rendered via XSLT for humans · search engines read the raw XML
        </p>
        <table>
          <tr>
            <th>URL</th>
            <th>Last modified</th>
            <th>Freq</th>
            <th>Priority</th>
            <th>Language versions</th>
          </tr>
          <xsl:for-each select="s:urlset/s:url">
            <tr>
              <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
              <td class="num"><xsl:value-of select="s:lastmod"/></td>
              <td class="num"><xsl:value-of select="s:changefreq"/></td>
              <td class="num"><xsl:value-of select="s:priority"/></td>
              <td>
                <xsl:for-each select="xhtml:link">
                  <span class="lang"><xsl:value-of select="@hreflang"/></span>
                </xsl:for-each>
              </td>
            </tr>
          </xsl:for-each>
        </table>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>

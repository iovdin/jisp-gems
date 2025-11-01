(use interval prnv once html on)

;(ado 
;   (new DataView result 0 (Math.min result.byteLength 131072))
;   (do (new TextDecoder "utf-8") 
;       (.decode it))
;   (parseBuf it))
;(prnv window)

(def slugify str
  (do str 
    (.trim)
    (.toLowerCase)
    (.replace /\W+/g " ")
    (.trim)
    (.replace /\s+/g "-")))

(= clickCount 0)

(once (is document.readyState "complete")
  ; fill in sidebar
  ; first lets find all h2
  (= tc (document.getElementById "tableContents"))
  (do (document.querySelectorAll "h2") 
     (.forEach (fn it index
                (do
                  (if (< index 2)
                    return)
                  (tc.appendChild 
                   (li
                      (a (href: (+ "#" (slugify it.textContent))) 
                         it.textContent))
                   (= it.id (slugify it.textContent))))))))


(part "public/index.html" 
  (use static-html)
  (head 
    (meta (: "httpEquiv" "content-type" "content" "text/html; charset=utf-8")) 
    (meta (: "name" "viewport" "content" "width=device-width, initial-scale=1.0, user-scalable=no"))
    (meta (: name "google-site-verification"
             content "LePGaCVPN5G9JsB_wdxPZJU99-E0eeRF2YEAVyHuGzk"))
    (script (src: "index.js"))
     
    (link (: rel "stylesheet" 
             href "https://unpkg.com/@highlightjs/cdn-assets@11.7.0/styles/default.min.css" 
             type "text/css"))
    (link (: rel "stylesheet" 
             href "style.css" 
             type "text/css")))
        
  (= hljs (require "highlight.js")
     fs (require "fs")
     md ((require "markdown-it")
         (: highlight (fn str lang
                          (do (prn lang)
                            (hljs.highlight str (language: lang)).value)))))
      
  (= gems 
     (for article `("intro_text" "intro_jisp" "html" "prnv" "on" "bind" "tap" "once" "defncall" "reactive" "part" "defs")
       (do (fs.readFileSync (+ "src/docs/" article ".md"))
           (.toString))))
        
  (body
    (md.render gems[0])
    (h2 (id: "table-of-contents") "Table of Contents")
    (ul (: id "tableContents" class "table-contents"))
    (for gem (gems.slice 1)
       (Array
          (md.render gem)
          (div (class: "ref")
           (a (href: "#table-of-contents") "back to contents")
           (a (href: "https://replit.com/@ilyaovdin/jisp-gems") "fork me on Replit"))))))

(part "server.js"
  (= express (require "express")
     app (express))
  (app.use (express.static "public"))
  (app.listen 8080))
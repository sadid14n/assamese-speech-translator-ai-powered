wbapliaionospeechAI sech eognition modl(OpenAI by faut)(Englsh,Hid,Bgbydfult).Nde.j+Exs + O SDK  + + ---

dexjsroutes/  transriptijs  trnlationjsopeaClienjsSjsSjs.veamplegitigor
    ackag.json
ailwindposcss.gitignoepckageonsrc/
    mainApx```

---

##Reqrments

- N**18+**(neededfortheOpenAISDKd ftch)-AnOpenAIAPIkey(forWhisperto+trnlaionviaCat ComltionsYoucan lat wapAI cstown/slf-otdmodel  mol/API usag is ctralzin vf---
Backed Setp (Expss+ OpAI Whspr)1. ****         
2.**Edt `.nv`**``i
 PORT=5000  COSORGIN=htt://llhost:5173  ONAIAI_KY=yourona_ap_key_her  WHSPEMOD=whp-1
MODL=g-4o-mi
```

3.**Insl depedncs**
  `bh
   cd bckn
   npmn
 ```4.**nd i dev moe**      npmru    5.###Bend API
**`**

  - **Body:** `multipart/form-data
    -`audio`: file(recorded/de; e.g. `.wav`, `.mp3`, `.webm`)
    - `language` (optional default: `as`fo Assamese)
  - **Respons:**

    ```json
    {
      "acript":"<>"
    }
    ```
**`**

  - **Body:** JSON

    ``json
    {
      "text":"<Assamese>",
    "Le": "n" // or "hi", "bn"c.
    }
    ```

  - **Respose:**

    ```jon
    {
     "T":"<taslatx>"
    }
```

-**`GE /p/heath`**  Quickhethchck point; rturs simple JSON onfirmng ken isunig.---Frnted Setp (Ract +Vit + Tailwd)1. **i**            

   The default value should work for local dev:  ``ini
   =5/api
   ``2.**Isall dpeencies**         install
   ```

3. **Run fontend dev server**

   ```bash
   npm r      URL shown  hterminal---

in th App****5 by default)  **** by default)  browser 
****
    - Click **Stat Recrding**o usyour .
    - Click **Stp** when done.
     - Recodingstats and duration are disye.

  - **Or uplod**
     - Use the file input to upload `wav`, `.mp3`, `.m4a`, `.webm`, etc.
**Transcribe**
     - sd th udio o thbackend, which calls Whisper.
     - The **ranscript** appars in he left output panel
**Transae**
    - Choos ouput,,Bgla) from the ropdown.
    - C  The translated text appears n thright ututpanel.

   - **Cpy& D**
    - Use **Copy** butons to copy tor to clipboard  **Download resul** to sava `.txt` file containing bot.

   - **H**
    - Ech succssfuranslatin saved nth **Htoy** pan    - Click a history itm to restore its transcrit + transtointo the main view.

---

## Where AI / L Lgic Lives

Backen srvice(easy t swap with youown models/):`backend/ap/srvics/transripinSrvice.js`Wraps **OpenA Whisr** (`opi.auo.tascripions.create`).
- Uss evvarables: `OPENAI_API_KEY`, `WHISPER_MODEL`.

-lationServie.js`
  - Waps **OpenAI Chat Completons** for transla.
  - Use nv vaabls: `OPENAI_API_KEY`, `TRANSLATION_MODEL`

To lug in our own models (self-hosted or other providers),replce those functios with calls to your moels whileingres and esponss

---
## Extending with aMERNStack

Thisproect is intentionally structred o you can drop it ino a larger MERN app:

- **Backend(Ne/Exprss)**
  - Youan mve `backed/app` nto yo exisg Expressserer sroutes/srces.
  - Add MgoDB odls for savig rnscpts/trnsationpermanetly.

-**Frontd (React)**  `ationInterface.jsx` is  self-conained man compnet. Importino your wnRectrout/pag srucue.

- **Ev & Cfig**
  -ll modelconfigs va.v` files.
  - To switch od, upde ly the  laer,ot theRecU.

---

## otes&rror Handling- Basic error andling  implemented onboh fontend and backend.
- The bakndlimtuploas to ~25 MB pr fl.
- For prouction,yushld:
  - Addauthentiation/rte-limitig.
  -Ue ersistentstrage (e.g.,3) forudio istea ofhe local `uplod` foder.
  - Serve the Rec app frmesae orig s the API oronfigure CORS ccordily
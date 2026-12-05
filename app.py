import streamlit as st
from io import BytesIO
from deep_translator import GoogleTranslator
from gtts import gTTS

st.set_page_config(page_title="Language Translation Tool", page_icon="🌐")
st.title("🌐 Language Translation Tool")

# Get all supported languages as {name: code}
languages = GoogleTranslator().get_supported_languages(as_dict=True)
names = [n.title() for n in languages.keys()]

col1, col2 = st.columns(2)
source = col1.selectbox("From", ["Auto Detect"] + names)
target = col2.selectbox("To", names, index=names.index("Hindi"))

text = st.text_area("Enter text to translate", height=150)

if st.button("Translate"):
    if not text.strip():
        st.warning("Please enter some text.")
    else:
        try:
            src_code = "auto" if source == "Auto Detect" else languages[source.lower()]
            tgt_code = languages[target.lower()]

            result = GoogleTranslator(source=src_code, target=tgt_code).translate(text)

            st.subheader("Translated Text")
            st.code(result, language=None)  # has a built-in copy button

            # Optional: text-to-speech
            try:
                audio = BytesIO()
                gTTS(text=result, lang=tgt_code).write_to_fp(audio)
                st.audio(audio)
            except Exception:
                st.info("Speech is not available for this language.")
        except Exception as e:
            st.error(f"Translation failed: {e}")
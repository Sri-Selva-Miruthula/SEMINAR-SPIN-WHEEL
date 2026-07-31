import streamlit as st
import streamlit.components.v1 as components
import base64
import os

# Configure the Streamlit page to take up the full screen
st.set_page_config(layout="wide", page_title="Placement Wheel Challenge")

# Hide Streamlit's default headers and menus for a cleaner look
hide_st_style = """
            <style>
            #MainMenu {visibility: hidden;}
            footer {visibility: hidden;}
            header {visibility: hidden;}
            </style>
            """
st.markdown(hide_st_style, unsafe_allow_html=True)

# Read the HTML structure
with open("index.html", "r", encoding="utf-8") as f:
    html_data = f.read()

# Read CSS and JS files
with open("style.css", "r", encoding="utf-8") as f:
    css_data = f.read()

with open("questions.js", "r", encoding="utf-8") as f:
    questions_data = f.read()

with open("script.js", "r", encoding="utf-8") as f:
    script_data = f.read()

# Inject CSS and JS directly into the HTML
# This bypasses the iframe sandboxing issue in Streamlit
html_data = html_data.replace('<link rel="stylesheet" href="style.css">', f'<style>\n{css_data}\n</style>')
html_data = html_data.replace('<script src="questions.js"></script>', f'<script>\n{questions_data}\n</script>')
html_data = html_data.replace('<script src="script.js"></script>', f'<script>\n{script_data}\n</script>')

# Convert any existing audio files in assets/ to base64
# This allows them to play inside the Streamlit iframe without needing a static file server
audio_files = ['tick.mp3', 'click.mp3', 'ding.mp3', 'buzzer.mp3', 'sparkle.mp3', 'applause.mp3']

for audio in audio_files:
    audio_path = os.path.join("assets", audio)
    if os.path.exists(audio_path):
        with open(audio_path, "rb") as f:
            b64_audio = base64.b64encode(f.read()).decode("utf-8")
            b64_uri = f"data:audio/mp3;base64,{b64_audio}"
            # Replace the relative path in the HTML/JS with the raw base64 data URI
            html_data = html_data.replace(f"assets/{audio}", b64_uri)

# Render the final combined HTML inside the Streamlit app
components.html(html_data, height=950, scrolling=True)

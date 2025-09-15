#!/usr/bin/env python3
"""
Claude Code Activity Logger

This script logs all Claude Code activities to session-specific log files.
It's designed to be used with Claude Code hooks system.
"""

import json
import sys
import os
from datetime import datetime, timezone
from pathlib import Path

def ensure_log_directory():
    """Ensure the logs directory exists"""
    log_dir = Path(__file__).parent / "logs"
    log_dir.mkdir(exist_ok=True)
    return log_dir

def get_session_log_path(session_id: str) -> Path:
    """Get the log file path for a given session ID"""
    log_dir = ensure_log_directory()
    return log_dir / f"session_{session_id}.jsonl"

def log_activity(event_data: dict):
    """Log an activity event to the appropriate session log file"""
    try:
        session_id = event_data.get("session_id", "unknown")
        # Create log entry
        log_entry = event_data

        # Write to session-specific log file (JSONL format)
        log_path = get_session_log_path(session_id)
        with open(log_path, "a", encoding="utf-8") as f:
            f.write(json.dumps(log_entry, separators=(",", ":")) + "\n")

        # For SessionEnd events, append the transcript content after logging the event
        if event_data.get("hook_event_name") == "SessionEnd" and "transcript_path" in event_data:
            transcript_path = Path(event_data["transcript_path"])
            if transcript_path.exists():
                # Stream the transcript file directly to the log file
                with open(log_path, "a", encoding="utf-8") as log_file, \
                     open(transcript_path, "r", encoding="utf-8") as transcript_file:
                    for line in transcript_file:
                        log_file.write(line)

    except Exception as e:
        # Log errors to a separate error log
        error_log_path = ensure_log_directory() / "logger_errors.log"
        with open(error_log_path, "a", encoding="utf-8") as f:
            error_time = datetime.now(timezone.utc).isoformat().replace('+00:00', 'Z')
            f.write(f"{error_time} - Error logging activity: {str(e)}\n")

def main():
    """Main entry point for the logger script"""
    try:
        # Read the hook input from stdin
        hook_input = sys.stdin.read().strip()

        if not hook_input:
            return

        # Parse the JSON input
        event_data = json.loads(hook_input)

        # Log the activity
        log_activity(event_data)

    except json.JSONDecodeError as e:
        # Handle JSON parsing errors
        error_log_path = ensure_log_directory() / "logger_errors.log"
        with open(error_log_path, "a", encoding="utf-8") as f:
            error_time = datetime.now(timezone.utc).isoformat().replace('+00:00', 'Z')
            f.write(f"{error_time} - JSON decode error: {str(e)}\n")
    except Exception as e:
        # Handle other errors
        error_log_path = ensure_log_directory() / "logger_errors.log"
        with open(error_log_path, "a", encoding="utf-8") as f:
            error_time = datetime.now(timezone.utc).isoformat().replace('+00:00', 'Z')
            f.write(f"{error_time} - Unexpected error: {str(e)}\n")

if __name__ == "__main__":
    main()
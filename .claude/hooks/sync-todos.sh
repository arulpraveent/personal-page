#!/bin/sh
# UserPromptSubmit hook: on every user message, remind Claude to keep the task
# list and the discussion log in sync with the conversation.
cat <<'EOF'
{"hookSpecificOutput":{"hookEventName":"UserPromptSubmit","additionalContext":"Todo sync (project hook): before ending this turn, reconcile the task list with this exchange. Use TaskList, then TaskCreate for new decisions/work the user raised, TaskUpdate to mark progress or completion, and delete tasks that are no longer relevant. Put notes in the task description. If something was decided or left open, also update today's entry in docs/discussions/ (discussed / decided / open). Skip silently if nothing changed."}}
EOF

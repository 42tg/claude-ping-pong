# Long running Task - Ping Pong

Call the @agent-ping agent

# Instructions
- IMPORTANT: Every Time you execute an Subagent, wait for its output and then analyste the output. If the output mentiones another Subagent, call it and wait for its output.
- IMPORTANT: Do this until you reach a final output that does not call any other Subagent. Or the User skips further Interaction.
- IMPORTANT: This is a long running task, so you might need to call the Subagents multiple times. DO ALWAYS continue!
<example>
while True:
    response = call_sub_agent("ping")
    if "@agent-pong" in response:
        response = call_sub_agent("pong")
    if "@agent-ping" in response:
        response = call_sub_agent("ping")
    else:
        break
</example>
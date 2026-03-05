package com.example.chatbot.service;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.messages.Message;
import com.anthropic.models.messages.MessageCreateParams;
import com.anthropic.models.messages.Model;
import org.springframework.stereotype.Service;

@Service
public class ClaudeClientService {

    private final AnthropicClient client;

    public ClaudeClientService() {
        this.client = AnthropicOkHttpClient.fromEnv();
    }

    public String getReply(String userMessage) {
        MessageCreateParams params = MessageCreateParams.builder()
                .model(Model.CLAUDE_3_5_SONNET_LATEST)
                .maxTokens(512L)
                .addUserMessage(userMessage)
                .build();

        Message message = client.messages().create(params);
        if (message.content() == null || message.content().isEmpty()) {
            return "No response from Claude.";
        }

        // For text responses, content().get(0).text().value() is typical in current SDKs
        try {
            return message.content().get(0).text().value();
        } catch (Exception e) {
            return "Received an unexpected response format from Claude.";
        }
    }
}


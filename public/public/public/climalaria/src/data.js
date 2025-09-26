// data.js - Sample malaria-related chat conversations

export const sampleChats = {
    // Malaria cases in Nairobi
    "chat-6": {
      id: "chat-6",
      title: "Malaria cases in Nairobi",
      messages: [
        { id: "msg-6-1", content: "What's the current status of malaria cases in Nairobi?", isUser: true, timestamp: "2025-03-20T09:15:23" },
        { id: "msg-6-2", content: "According to our latest surveillance data, Nairobi County has reported 237 confirmed malaria cases in the past month, representing a 15% decrease compared to the same period last year. The majority of cases (68%) are being reported from informal settlements in the eastern parts of the city, particularly in areas with inadequate drainage systems.", isUser: false, timestamp: "2025-03-20T09:16:05" },
        { id: "msg-6-3", content: "Are there specific neighborhoods with higher risk?", isUser: true, timestamp: "2025-03-20T09:16:42" },
        { id: "msg-6-4", content: "Yes, our geospatial analysis shows clustering of cases in Kibera, Mathare, and parts of Eastleigh. These areas show a test positivity rate of 7.3% compared to the city-wide average of 2.8%. Recent infrastructure changes, including the new drainage projects along Ngong River, have reduced breeding sites in previously high-transmission areas like Donholm and Umoja, resulting in a 27% case reduction in those neighborhoods.", isUser: false, timestamp: "2025-03-20T09:17:38" },
        { id: "msg-6-5", content: "What prevention measures are being implemented in those high-risk areas?", isUser: true, timestamp: "2025-03-20T09:18:15" },
        { id: "msg-6-6", content: "The Nairobi County Health Department has implemented a targeted intervention program in these high-risk neighborhoods. This includes: 1) Distribution of over 15,000 insecticide-treated nets in the past quarter, 2) Weekly larviciding of identified breeding sites, 3) Community health worker visits to improve case detection and treatment compliance, and 4) Mobile clinic services that have increased testing rates by 35%. Additionally, the urban malaria task force has established six new surveillance sites in these areas to improve early detection capabilities.", isUser: false, timestamp: "2025-03-20T09:19:53" }
      ]
    },
    
    // Prevention measures for malaria
    "chat-7": {
      id: "chat-7",
      title: "Prevention measures for malaria",
      messages: [
        { id: "msg-7-1", content: "What are the most effective prevention measures for malaria in Kenya?", isUser: true, timestamp: "2025-03-20T08:04:12" },
        { id: "msg-7-2", content: "For Kenya specifically, our effectiveness analyses show that long-lasting insecticidal nets (LLINs) remain the cornerstone intervention, reducing transmission by 50-62% when consistently used. Indoor residual spraying (IRS) has shown 30-45% reduction in targeted communities, particularly in the western regions. For pregnant women and children under five, intermittent preventive treatment (IPTp) and seasonal malaria chemoprevention (SMC) respectively have demonstrated significant protection, reducing clinical malaria by 55-70% in these vulnerable groups.", isUser: false, timestamp: "2025-03-20T08:05:27" },
        { id: "msg-7-3", content: "How effective are these measures in urban versus rural settings?", isUser: true, timestamp: "2025-03-20T08:06:10" },
        { id: "msg-7-4", content: "There are notable differences in effectiveness between urban and rural settings in Kenya. In rural areas, LLINs show higher effectiveness (58-62% reduction) compared to urban areas (42-50% reduction), likely due to different vector behaviors and sleeping patterns. Conversely, larval source management shows higher impact in urban settings (38-45% reduction) versus rural areas (15-25% reduction) due to the more identifiable and manageable breeding sites in urban environments. Community-based interventions generally show stronger sustained results in rural settings, while structural improvements to housing and drainage have greater relative impact in urban contexts.", isUser: false, timestamp: "2025-03-20T08:08:39" },
        { id: "msg-7-5", content: "What new prevention technologies are being tested in Kenya?", isUser: true, timestamp: "2025-03-20T08:09:15" },
        { id: "msg-7-6", content: "Kenya is at the forefront of testing several innovative prevention technologies. These include: 1) Dual-active ingredient bed nets that combat insecticide resistance, currently in phase III trials in Kisumu County showing promising 23% additional reduction over standard LLINs; 2) Attractive targeted sugar baits (ATSBs) being piloted in Kilifi that target outdoor-biting mosquitoes; 3) Spatial repellent products that create protective zones around homes, with pilot studies showing 36% reduction in human-vector contact; and 4) Gene drive technologies being evaluated in contained laboratory settings at KEMRI. Additionally, the RTS,S malaria vaccine rollout is being expanded to new counties following the initial implementation program.", isUser: false, timestamp: "2025-03-20T08:11:47" }
      ]
    },
    
    // Malaria trends 2020-2023
    "chat-8": {
      id: "chat-8",
      title: "Malaria trends 2020-2023",
      messages: [
        { id: "msg-8-1", content: "Can you analyze the malaria trends in Kenya from 2020 to 2023?", isUser: true, timestamp: "2025-03-19T14:22:18" },
        { id: "msg-8-2", content: "The overall malaria trend in Kenya from 2020-2023 shows a mixed pattern with regional variations. Nationally, there was a 22% decrease in confirmed cases from 2020 (5.7 million) to 2023 (4.4 million). However, this decrease wasn't uniform across the country or across years. 2021 actually saw a 12% increase in cases compared to 2020, likely due to the disruption of prevention activities during the COVID-19 pandemic and heavy rainfall patterns that year. The trend then reversed with decreases of 18% in 2022 and 15% in 2023.", isUser: false, timestamp: "2025-03-19T14:24:36" },
        { id: "msg-8-3", content: "Were there any notable seasonal patterns during this period?", isUser: true, timestamp: "2025-03-19T14:25:11" },
        { id: "msg-8-4", content: "Yes, seasonal patterns remained consistent but with changing intensity. The bimodal transmission peaks following the long and short rainy seasons (April-June and October-November) persisted throughout 2020-2023. However, we observed a gradual shift in the timing of peak transmission, with the first annual peak occurring approximately 2-3 weeks earlier in 2023 compared to 2020. This aligns with changing rainfall patterns documented during this period. Additionally, the inter-seasonal low periods showed progressively higher baseline case numbers from 2020 to 2022, before decreasing again in 2023, suggesting changes in residual transmission dynamics.", isUser: false, timestamp: "2025-03-19T14:27:22" },
        { id: "msg-8-5", content: "What were the main factors contributing to the decrease in 2023?", isUser: true, timestamp: "2025-03-19T14:28:04" },
        { id: "msg-8-6", content: "Several factors contributed to the significant case reduction in 2023. First, the national LLIN mass distribution campaign in late 2022 achieved 87% coverage of the target population, improving the availability of bed nets. Second, the scale-up of community case management programs reached 64% of high-burden areas, improving early detection and treatment. Third, the expansion of SMC to cover 18 high-burden counties (up from 10 in 2020) protected more vulnerable children. Finally, meteorological factors played a role, with the 2023 long rains being less intense than previous years, resulting in fewer mosquito breeding sites. Our attribution modeling suggests prevention interventions contributed approximately 65% to the observed reduction, with environmental factors accounting for about 35%.", isUser: false, timestamp: "2025-03-19T14:31:19" }
      ]
    },
    
    // Counties with highest infection rates
    "chat-9": {
      id: "chat-9",
      title: "Counties with highest infection rates",
      messages: [
        { id: "msg-9-1", content: "Which Kenyan counties currently have the highest malaria infection rates?", isUser: true, timestamp: "2025-03-19T09:05:36" },
        { id: "msg-9-2", content: "Based on the latest surveillance data, the counties with the highest malaria parasite prevalence rates (PfPR) in Kenya are: 1) Siaya (27.8%), 2) Homa Bay (26.3%), 3) Migori (24.1%), 4) Busia (21.5%), and 5) Kisumu (19.7%). These counties, all located in the Lake Victoria basin in western Kenya, consistently report the highest transmission intensity. The coastal counties of Kilifi (14.3%) and Kwale (13.8%) follow, representing another significant transmission zone. It's worth noting that even within these high-burden counties, prevalence can vary considerably between sub-counties.", isUser: false, timestamp: "2025-03-19T09:07:12" },
        { id: "msg-9-3", content: "Are there any counties showing concerning upward trends?", isUser: true, timestamp: "2025-03-19T09:08:01" },
        { id: "msg-9-4", content: "Yes, several counties are showing concerning upward trends that warrant attention. Marsabit County in the northern region has experienced the most dramatic increase, with prevalence rising from 2.1% in 2022 to 7.9% in the most recent surveys. This appears to be linked to changing precipitation patterns and population movement. Tana River and Lamu counties along the coast have also shown increases of 30-45% in case incidence over the past year. Additionally, some traditionally low-transmission counties in the central highlands, including parts of Nyeri and Meru, have reported small but statistically significant increases in local transmission, potentially signaling altitudinal expansion of the vector range.", isUser: false, timestamp: "2025-03-19T09:10:47" },
        { id: "msg-9-5", content: "What intervention strategies are recommended for these high-burden counties?", isUser: true, timestamp: "2025-03-19T09:11:29" },
        { id: "msg-9-6", content: "For these high-burden counties, we recommend a comprehensive approach tailored to their specific transmission dynamics. In the Lake Victoria region, the focus should be on: 1) Dual-insecticide nets due to the high level of pyrethroid resistance documented in this region; 2) Expanded SMC coverage to at least 90% of eligible children; 3) Larviciding in identified hotspots, particularly around lake shores and irrigation schemes; and 4) Enhanced surveillance with rapid response teams to address localized outbreaks. For the coastal counties, we recommend adding IRS in targeted sub-counties with highest transmission, particularly prior to the long rainy season. For counties with emerging transmission, investigation of vector breeding sites and targeted elimination of transmission foci is essential before cases increase further.", isUser: false, timestamp: "2025-03-19T09:14:55" }
      ]
    },
    
    // Climate impact on malaria spread
    "chat-10": {
      id: "chat-10",
      title: "Climate impact on malaria spread",
      messages: [
        { id: "msg-10-1", content: "How is climate change affecting malaria spread in Kenya?", isUser: true, timestamp: "2025-03-15T16:42:11" },
        { id: "msg-10-2", content: "Climate change is significantly altering malaria transmission dynamics in Kenya through multiple pathways. Temperature increases are expanding the geographic range of Anopheles mosquitoes into previously malaria-free highland areas above 1800 meters, where we're now seeing established transmission in areas like parts of Kericho and Nandi counties. Changed rainfall patterns are creating new temporal transmission windows, with sporadic short but intense rainfall events creating ideal breeding conditions even during traditionally dry periods. Extended dry seasons followed by heavy rainfall are particularly problematic, often leading to case spikes 3-5 weeks after these weather transitions.", isUser: false, timestamp: "2025-03-15T16:44:29" },
        { id: "msg-10-3", content: "Are you able to predict these climate-related changes?", isUser: true, timestamp: "2025-03-15T16:45:14" },
        { id: "msg-10-4", content: "Our predictive capabilities for climate-related malaria changes have improved significantly. By integrating downscaled climate models with our entomological and epidemiological datasets, we're now able to project transmission potential with 73-82% accuracy for a 3-month horizon. We've successfully mapped altitude-specific temperature thresholds that trigger increased vector development rates. Our models now incorporate soil moisture indices derived from satellite data, which have proven to be excellent predictors of vector breeding potential even before visible standing water forms. However, challenges remain in predicting the impact of extreme weather events and in modeling how human adaptation behaviors (like migration or changing agricultural practices) will interact with changing climate conditions.", isUser: false, timestamp: "2025-03-15T16:47:38" },
        { id: "msg-10-5", content: "How should our prevention strategies adapt to these climate changes?", isUser: true, timestamp: "2025-03-15T16:48:22" },
        { id: "msg-10-6", content: "To adapt prevention strategies to climate change realities, several approaches are recommended: 1) Implement dynamic timing of interventions based on climate forecasts rather than fixed calendar schedules, particularly for IRS campaigns and SMC administration; 2) Establish early warning systems in highland areas at risk of new transmission, with pre-positioned resources for rapid response; 3) Expand vector surveillance to monitor changing vector species composition and behaviors, as different Anopheles species may become dominant under new climate conditions; 4) Incorporate climate-resilient housing improvements (improved ventilation, screening) in construction programs; and 5) Integrate malaria prevention with other climate adaptation efforts, particularly water management projects which can either mitigate or exacerbate breeding sites. Additionally, training health workers in emerging malaria regions to recognize and treat a disease they may have little experience with is crucial.", isUser: false, timestamp: "2025-03-15T16:51:15" }
      ]
    },
    
    // Basic malaria information chat
    "chat-1": {
      id: "chat-1",
      title: "Malaria Basics",
      messages: [
        { id: "msg-1-1", content: "What are the main symptoms of malaria?", isUser: true, timestamp: "2025-03-15T10:23:15" },
        { id: "msg-1-2", content: "The main symptoms of malaria typically include fever, chills, headache, muscle aches, and fatigue. Some patients may also experience nausea, vomiting, and diarrhea. Severe cases can lead to jaundice, seizures, and respiratory distress. Symptoms usually appear 10-15 days after being bitten by an infected mosquito.", isUser: false, timestamp: "2025-03-15T10:23:45" },
        { id: "msg-1-3", content: "How is malaria diagnosed?", isUser: true, timestamp: "2025-03-15T10:24:30" },
        { id: "msg-1-4", content: "Malaria is typically diagnosed through blood tests. The gold standard is microscopic examination of blood films, which can identify the Plasmodium parasite. Rapid diagnostic tests (RDTs) are also commonly used, especially in field settings, as they provide quick results. PCR tests are more sensitive and can detect low levels of parasites but are less commonly available in endemic areas.", isUser: false, timestamp: "2025-03-15T10:25:10" }
      ]
    },
    
    // Malaria prediction model chat
    "chat-2": {
      id: "chat-2",
      title: "Prediction Model Analysis",
      messages: [
        { id: "msg-2-1", content: "What variables are most important in predicting malaria outbreaks?", isUser: true, timestamp: "2025-03-16T14:12:05" },
        { id: "msg-2-2", content: "Based on our current model, the most significant predictors of malaria outbreaks include: 1) Rainfall patterns (particularly 1-2 months prior), 2) Temperature range (especially minimum temperatures above 18°C), 3) Proximity to standing water, 4) Previous outbreak data in the region, and 5) Population density and movement patterns. Environmental factors generally account for about 65% of the predictive power in our model.", isUser: false, timestamp: "2025-03-16T14:12:42" },
        { id: "msg-2-3", content: "How accurate is the current prediction model?", isUser: true, timestamp: "2025-03-16T14:13:18" },
        { id: "msg-2-4", content: "Our current model achieves 83% accuracy in predicting outbreak events within a 2-week window. The sensitivity is 79% (ability to correctly identify actual outbreaks) and specificity is 86% (correctly identifying non-outbreak periods). The model performs best in regions with consistent seasonal patterns and sufficient historical data. We're still working to improve predictions in areas with irregular rainfall or recent changes in land use.", isUser: false, timestamp: "2025-03-16T14:14:05" },
        { id: "msg-2-5", content: "Can we incorporate satellite data to improve predictions?", isUser: true, timestamp: "2025-03-16T14:14:37" },
        { id: "msg-2-6", content: "Yes, satellite data has shown significant promise in enhancing our predictive capabilities. We're currently integrating NASA MODIS and Landsat data to track vegetation indices (NDVI), surface water, and land surface temperatures at higher resolutions. Preliminary tests show a 7-9% improvement in prediction accuracy when incorporating these datasets. The biggest challenge remains processing this data in near-real-time for actionable predictions.", isUser: false, timestamp: "2025-03-16T14:16:22" }
      ]
    },
    
    // Prevention strategies chat
    "chat-3": {
      id: "chat-3",
      title: "Prevention Strategies",
      messages: [
        { id: "msg-3-1", content: "Which intervention methods are most effective in high-risk areas?", isUser: true, timestamp: "2025-03-17T09:45:23" },
        { id: "msg-3-2", content: "In high-risk areas, a combined approach yields the best results. Insecticide-treated bed nets (ITNs) remain highly effective, reducing transmission by 50-60% when properly used. Indoor residual spraying (IRS) complements this with additional 25-30% reduction. For highest-risk populations, seasonal malaria chemoprevention (SMC) has shown 75% reduction in clinical cases among children under 5. Community-based programs that integrate these approaches with education and surveillance show the most sustainable impacts.", isUser: false, timestamp: "2025-03-17T09:46:11" },
        { id: "msg-3-3", content: "How do we account for insecticide resistance in our models?", isUser: true, timestamp: "2025-03-17T09:47:40" },
        { id: "msg-3-4", content: "We've incorporated insecticide resistance data from WHO monitoring networks into our latest models. The system now includes resistance factors for major vector species and common insecticides. When resistance levels exceed 30% survival in standard bioassays, the model adjusts the expected efficacy of interventions accordingly. This is particularly important for projections beyond 6 months, as resistance can develop rapidly. We recommend collecting local resistance data wherever possible to calibrate these parameters.", isUser: false, timestamp: "2025-03-17T09:48:55" },
        { id: "msg-3-5", content: "What's the cost-effectiveness ratio for different intervention packages?", isUser: true, timestamp: "2025-03-17T09:49:32" },
        { id: "msg-3-6", content: "Our cost-effectiveness analysis shows that in high-transmission settings, ITNs cost approximately $27-35 per DALY averted, making them the most cost-effective core intervention. IRS ranges from $40-70 per DALY averted, with higher costs but good effectiveness in specific contexts. SMC for children averages $65-90 per DALY averted. Integrated approaches that target high-risk seasons predicted by our model can improve these ratios by 15-20% through more efficient resource allocation.", isUser: false, timestamp: "2025-03-17T09:50:44" }
      ]
    },
    
    // Regional analysis chat
    "chat-4": {
      id: "chat-4",
      title: "Regional Analysis",
      messages: [
        { id: "msg-4-1", content: "What does the model predict for the Lake Victoria region in the next 3 months?", isUser: true, timestamp: "2025-03-18T11:20:15" },
        { id: "msg-4-2", content: "For the Lake Victoria region, our model predicts a 30-40% increase in malaria transmission rates over the next 3 months, primarily in the eastern and southern shoreline areas. This is driven by the unusually extended rainy season and above-average minimum temperatures (2.3°C higher than historical averages). Areas within 5km of the lake show the highest risk levels. We recommend prioritizing resource deployment to the Siaya, Homa Bay, and Migori counties, which show the highest probability of case increases.", isUser: false, timestamp: "2025-03-18T11:21:08" },
        { id: "msg-4-3", content: "How does this compare to last year's pattern in the same region?", isUser: true, timestamp: "2025-03-18T11:21:47" },
        { id: "msg-4-4", content: "Compared to last year, this represents a significant departure from the pattern. Last year, this region experienced a 15% decrease in cases during the same period due to the shorter rainy season and successful IRS campaigns in key hotspots. The current projected increase (30-40%) means we're looking at approximately 55-65% more cases than the same period last year. This is consistent with the 5-year cyclical pattern we've observed in this region, though intensified by the climate anomalies noted in our seasonal forecast.", isUser: false, timestamp: "2025-03-18T11:23:15" }
      ]
    },
    
    // Data integration discussion
    "chat-5": {
      id: "chat-5",
      title: "Data Integration",
      messages: [
        { id: "msg-5-1", content: "Can we integrate the case data from rural health centers into the prediction model?", isUser: true, timestamp: "2025-03-19T15:34:21" },
        { id: "msg-5-2", content: "Yes, integrating rural health center data would significantly enhance the model's performance. Our framework can ingest this data through the secure API or via the batch upload system. For optimal results, we recommend including at minimum: confirmed case counts, test positivity rates, and patient age demographics. Even when reporting is delayed or irregular, our model can accommodate this using temporal interpolation methods.", isUser: false, timestamp: "2025-03-19T15:35:18" },
        { id: "msg-5-3", content: "What about mobile health reporting systems? Can those feed into the model?", isUser: true, timestamp: "2025-03-19T15:36:42" },
        { id: "msg-5-4", content: "Absolutely. Mobile health reporting systems are ideal data sources for our prediction platform. We currently support integration with DHIS2, CommCare, and ODK-based systems through secure data bridges. The real-time nature of mobile reporting can reduce prediction latency by 5-7 days compared to traditional reporting systems. We've developed specific validation algorithms to handle the unique characteristics of mobile-reported data, including duplicate detection and location verification.", isUser: false, timestamp: "2025-03-19T15:38:17" },
        { id: "msg-5-5", content: "How frequently should the model be updated with new case data?", isUser: true, timestamp: "2025-03-19T15:39:01" },
        { id: "msg-5-6", content: "For optimal performance, we recommend daily data integration during high-transmission seasons and weekly updates during low-transmission periods. The model automatically adjusts its temporal resolution based on the reporting frequency. In areas with limited connectivity, even monthly batch updates provide value, though with reduced early warning capabilities (dropping from 2-3 weeks to 1 week lead time for outbreak predictions). Our system logs data freshness as a quality metric for each prediction.", isUser: false, timestamp: "2025-03-19T15:40:23" }
      ]
    }
  };
  
  // Function to fetch a specific chat by ID
  export const fetchChatById = (chatId) => {
    return new Promise((resolve, reject) => {
      // Simulate network delay
      setTimeout(() => {
        const chat = sampleChats[chatId];
        if (chat) {
          resolve(chat);
        } else {
          reject(new Error(`Chat with ID ${chatId} not found`));
        }
      }, 600); // Simulate a slight delay for realism
    });
  };
  
  // Function to fetch all chat summaries (for sidebar/list view)
  export const fetchAllChats = () => {
    return new Promise((resolve) => {
      // Simulate network delay
      setTimeout(() => {
        const chatSummaries = Object.values(sampleChats).map(chat => ({
          id: chat.id,
          title: chat.title,
          // Get the last message for preview
          lastMessage: chat.messages[chat.messages.length - 1].content,
          // Get the timestamp of the last message
          lastActivity: chat.messages[chat.messages.length - 1].timestamp
        }));
        
        // Sort by most recent activity
        chatSummaries.sort((a, b) => new Date(b.lastActivity) - new Date(a.lastActivity));
        
        resolve(chatSummaries);
      }, 800); // Simulate a slight delay for realism
    });
  };
  
  // Function to create a new chat
  export const createNewChat = (title = "New Malaria Analysis") => {
    return new Promise((resolve) => {
      // Simulate network delay
      setTimeout(() => {
        const newChatId = `chat-${Date.now()}`;
        const newChat = {
          id: newChatId,
          title: title,
          messages: []
        };
        
        // In a real implementation, you'd save this to a database
        // For this mock, we'll just add it to our sample chats
        sampleChats[newChatId] = newChat;
        
        resolve(newChat);
      }, 500);
    });
  };
  
  // Function to add a message to a chat
  export const addMessageToChat = (chatId, messageContent, isUser = true) => {
    return new Promise((resolve, reject) => {
      // Simulate network delay
      setTimeout(() => {
        const chat = sampleChats[chatId];
        
        if (!chat) {
          reject(new Error(`Chat with ID ${chatId} not found`));
          return;
        }
        
        const newMessage = {
          id: `msg-${chatId}-${Date.now()}`,
          content: messageContent,
          isUser: isUser,
          timestamp: new Date().toISOString()
        };
        
        chat.messages.push(newMessage);
        
        resolve(newMessage);
      }, 300);
    });
  };
  
  // Function to simulate AI response for malaria queries
  export const generateAIResponse = (userQuery) => {
    return new Promise((resolve) => {
      // Simulate AI processing time
      setTimeout(() => {
        // Simple keyword-based responses for demo purposes
        let response = "";
        
        const lowerCaseQuery = userQuery.toLowerCase();
        
        if (lowerCaseQuery.includes("symptom")) {
          response = "Common malaria symptoms include fever, chills, headache, muscle aches, and fatigue. Severe cases may present with jaundice, seizures, respiratory distress, or altered consciousness.";
        } else if (lowerCaseQuery.includes("predict") || lowerCaseQuery.includes("forecast")) {
          response = "Based on current environmental data and case reports, our model predicts a 25% increase in transmission risk in the target region over the next 3 weeks. Key factors driving this prediction include recent rainfall, temperature patterns, and previous case distribution.";
        } else if (lowerCaseQuery.includes("prevention") || lowerCaseQuery.includes("intervention")) {
          response = "For the predicted high-risk areas, we recommend prioritizing distribution of insecticide-treated nets, targeted indoor residual spraying, and community awareness campaigns. Given the seasonal pattern, these interventions would be most effective if deployed within the next 2 weeks.";
        } else if (lowerCaseQuery.includes("data") || lowerCaseQuery.includes("report")) {
          response = "The latest data shows a test positivity rate of 18.3% across the surveillance sites, with higher rates (22-25%) in the eastern districts. Case distribution shows significant clustering around water bodies and areas with limited healthcare access.";
        } else {
          response = "I'd be happy to help analyze malaria prediction data or answer questions about transmission patterns, intervention strategies, or regional risk assessments. Could you provide more specific details about what you'd like to know?";
        }
        
        resolve(response);
      }, 1200);
    });
  };
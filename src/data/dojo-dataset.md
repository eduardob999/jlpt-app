### S0 EXAM_FORMAT
```
section|question_type_jp|question_type_en|num_questions|recommended_seconds_per_question|what_it_tests|top_strategy
言語知識(文字・語彙)|問題1 漢字読み|Kanji reading|5|20|Reading of underlined kanji words|Check on-kun type and long vowels or voicing; eliminate by compound pattern
言語知識(文字・語彙)|問題2 表記|Orthography (kana to kanji)|5|20|Choosing correct kanji for kana words|Spot look-alike components and homophones; recall compounds, not isolated kanji
言語知識(文字・語彙)|問題3 語形成|Word formation|5|30|Prefixes, suffixes and compounds|Match affix meaning to the stem; use 非／不／未／無 and 的／性／化 distinctions
言語知識(文字・語彙)|問題4 文脈規定|Contextual vocabulary|7|35|Choosing the word fitting the context|Check collocation and part of speech before meaning
言語知識(文字・語彙)|問題5 言い換え類義|Paraphrase / synonyms|5|35|Close synonyms of an underlined word|Substitute each option into the sentence and keep the nuance
言語知識(文字・語彙)|問題6 用法|Usage|5|45|Whether a word is used correctly in sentences|Test each sentence for collocation; reject options with mismatched subject or object
言語知識(文法)|問題7 文法形式の判断|Grammar form selection|12|40|Choosing the grammatical form that fits|Check connection first, then polarity, main-clause constraint and formality
言語知識(文法)|問題8 文の組み立て|Sentence composition (star)|5|75|Ordering four chunks, answer is the starred slot|Fix the rigid pairs first, then build the sentence and read it aloud
言語知識(文法)|問題9 文章の文法|Text grammar|5|60|Cohesion, connectives and grammar inside a passage|Read the sentence before and after the blank; connectives follow logic
読解|問題10 内容理解(短文)|Short passage comprehension|5|120|Short passages about 200 characters on work or daily life|Read the question first; find the underlined clause and its reason
読解|問題11 内容理解(中文)|Medium passage comprehension|9|150|Passages of about 500 characters, essays or explanations|Mark conjunctions and the 〜のだ conclusion; answers follow the writer's logic
読解|問題12 統合理解|Integrated comprehension|2|270|Comparing two passages on the same theme|Note each writer's stance in one line, then compare
読解|問題13 主張理解(長文)|Claim comprehension (long)|3|200|Long passage of about 900 characters on an argument|Locate the claim near the end; avoid examples as answers
読解|問題14 情報検索|Information retrieval|2|150|Finding information in a notice, ad or table|Underline conditions and exceptions in the question, then scan the table
聴解|問題1 課題理解|Task-based comprehension|5|fixed audio|Understanding what to do next|Listen for the final decision and corrections such as やっぱり
聴解|問題2 ポイント理解|Point comprehension|6|fixed audio|Understanding the key point after a prompt|Read options during the pause and listen for the reason asked
聴解|問題3 概要理解|Summary comprehension|5|fixed audio|Grasping the overall main idea with no printed options|Take notes on the speaker's stance and conclusion
聴解|問題4 即時応答|Quick response|12|fixed audio|Choosing the best reply to a short utterance|Eliminate replies that repeat the question or answer a different question
聴解|問題5 統合理解|Integrated listening|4|fixed audio|Comparing information across long talks or conversations|Note each speaker's preference and the condition that decides
全体|言語知識・読解 105分|TIMING|n/a|n/a|105 min total; entry 8:30-9:10, start 9:10 on 6 Dec 2026|Plan about 17 min vocabulary, 19 min grammar, 56 min reading, rest for review
全体|聴解 50分|TIMING|n/a|n/a|50 min; starts about 11:45 and ends about 12:50|Use pauses to read options; never go back to a missed item
全体|合格点(総合)|PASS_MARK|n/a|n/a|Scaled total at least 90 of 180|Scores are scaled by IRT, not by raw number correct
全体|区分別基準点|PASS_MARK|n/a|n/a|At least 19 of 60 in vocabulary-grammar, reading and listening each|A section below 19 fails you even if the total exceeds 90
全体|形式変更|FORMAT_CHANGE_NOTE|n/a|n/a|No N2 format change found for Dec 2026; paper-based mark-sheet; IRT scaled scoring|Check jlpt.jp and your admission ticket on the day
```

### S1 GRAMMAR_N2
```
id|pattern|variants|level|cluster|subcluster|meaning_en|connection|particles_in_pattern|formality|spoken_only|polarity|main_clause|subject|tense_note|contrast_ids|nuance|example_jp|answer|example_en|trap
n2_totan|〜たとたん(に)|とたん,とたんに|N2|time|sudden-succession|the moment that; just as|V-ta|と,に|2|N|0|fact_past,surprise|diff|Always past; clause ends in た|n2_shidai_1,n2_yaina_ya,n2_katoomou|Unexpected event right after an action; unintended, speaker's will not involved.|ドアを開けた＿＿＿、猫が飛び出してきた。|とたん|The moment I opened the door, a cat dashed out.|次第 needs V-masu and allows will; fails because the event here is unexpected and past.
n2_shidai_1|〜次第|V-masu次第|N2|time|immediate-sequence|as soon as; once|V-masu-stem,N|なし|3|N|0|will_ok,no_will|same|Main clause is future; not past|n2_totan,n2_yaina_ya|Polite business style: once X is done I will do Y; speaker volition and requests allowed.|空港に着き＿＿＿、ご連絡いたします。|次第|As soon as I arrive at the airport, I will contact you.|とたん needs past fact and unexpected event; fails with future intention.
n2_shidai_2|〜次第だ／〜次第で(は)|次第では,次第によっては|N2|condition|depends-on|depends on; up to|N|で,は,だ|3|N|0|any|any|Noun decides outcome; no tense change|n2_ni_oujite,n3_niyotte,n2_ni_kakawarazu|Result is decided by the noun; 次第で(は) implies outcomes differ by case.|成功するかどうかは努力＿＿＿だ。|次第|Whether you succeed depends on your effort.|に応じて means in proportion to; fails because success is entirely up to effort.
n2_yaina_ya|〜や否や|やいなや|N2|time|immediate-sequence|no sooner than; as soon as|V-dict|や,いな|5|N|0|fact_past,surprise|diff|Past fact; verb stays dictionary form|n2_totan,n2_katoomou,n2_kanai_ka_no_uchi_ni|Stiff written equivalent of とたん; two events almost simultaneous.|彼は部屋に入る＿＿＿、大声で叫び始めた。|や否や|No sooner had he entered the room than he started shouting.|とたん needs V-ta before it; fails after dictionary form 入る.
n2_katoomou|〜かと思うと／〜かと思ったら|かと思ったら,かと思えば|N2|time|contrast-sequence|just when I thought; no sooner than|plain-form|と,か,思う|2|N|0|fact_past,surprise|diff|Speaker observed; past or present fact|n2_totan,n2_yaina_ya,n2_kanai_ka_no_uchi_ni|Rapid sharp change in observed state; often opposite states; speaker's own action usually not used.|さっきまで泣いていた＿＿＿、もう笑っている。|かと思うと|Just when I thought he was crying, he's already laughing.|や否や follows V-dict directly; fails after a plain past clause describing a state change.
n2_kanai_ka_no_uchi_ni|〜か〜ないかのうちに|かどうかのうちに|N2|time|immediate-sequence|almost at the same moment as|V-dict,V-ta|か,ない,うち,に|3|N|0|fact_past|any|Same verb repeated affirmative and negative|n2_totan,n2_yaina_ya|Second event starts before first is finished; verb repeated in affirmative and negative.|ベルが鳴り終わる＿＿＿鳴り終わらない＿＿＿、生徒が走り出した。|か…かのうちに|A student ran out almost before the bell had finished ringing.|や否や does not repeat the verb in negative; fails with this か～ないか structure.
n2_sai_ni|〜際(に)|際,際は,際には|N2|time|occasion|when; on the occasion of|V-dict,V-ta,N+の|に,は|3|N|0|any|any|Dict or ta form both allowed|n2_ni_saishite,n2_ni_atatte,n5_toki|Formal substitute for とき; neutral occasion, not necessarily a grand event.|お帰りの＿＿＿は、忘れ物にご注意ください。|際|When you leave, please be careful not to forget anything.|に際して needs a one-off major occasion; fails for routine departure.
n2_ni_saishite|〜に際して|に際し,に際しての|N2|time|special-occasion|on the occasion of; at the time of|V-dict,N|に,して|4|N|0|any|any|Dict form only|n2_sai_ni,n2_ni_atatte,n2_ni_sakidatte|At the start of an important one-off event; formal; main clause often notice or request. Nearly same as にあたって.|入会＿＿＿のご注意をお読みください。|に際して|Please read the notes for joining.|際 needs の before a noun and cannot take して; fails with 入会 plus ご注意 phrase.
n2_ni_atatte|〜にあたって／〜にあたり|にあたり,にあたっての|N2|time|special-occasion|on the occasion of; when about to|V-dict,N|に,あたって|4|N|0|will_ok,emotion_eval|any|Dict form; at start of important event|n2_ni_saishite,n2_ni_sakidatte,n2_sai_ni|When starting something important; stresses preparation or resolve; main clause may be request or will.|新しい事業を始める＿＿＿、資金を集めた。|にあたって|In starting a new business, we raised funds.|に先立って fits too in some contexts; 際 is too casual and cannot show preparation.
n2_ni_sakidatte|〜に先立って／〜に先立ち|に先立ち,に先立つ|N2|time|before-event|prior to; ahead of|V-dict,N|に,先立って|4|N|0|any|any|Dict form; main event comes later|n2_ni_atatte,n2_ni_saishite,n4_mae_ni|Preparation or ceremony done before a major event; the later event is the noun.|開会＿＿＿、校長が挨拶した。|に先立って|Prior to the opening, the principal gave a greeting.|にあたって covers the moment of starting; fails when the action clearly precedes the event.
n2_te_irai|〜て以来|以来|N2|time|since-then|ever since|V-te,N|以来|3|N|0|any|same|Continues to present; usually ends in ている|n4_te_kara,n3_te_hajimete|Since a significant event, a state continues to now; not for one-off short-term events.|日本に来＿＿＿、一度も国に帰っていない。|て以来|Ever since coming to Japan, I haven't gone home once.|てから needs no continuing-state meaning; fails with 一度も…ない continuing to present.
n2_ageku|〜あげく(に)|あげくに,あげくの|N2|result|after-effort|in the end; after all that|V-ta,N+の|に,の|3|N|-|fact_past,neg_result,emotion_eval|any|Past; negative final result|n2_sue_ni,n4_te_kara|After long trouble a bad result follows; never a good outcome, unlike 末に.|散々迷った＿＿＿、結局やめることにした。|あげく|After agonizing a long time, I finally decided to quit.|末に allows good results; weaker fit when outcome is an unhappy giving up.
n2_sue_ni|〜末(に)|たすえに,の末に|N2|result|after-effort|after long; finally|V-ta,N+の|に,の|3|N|0|fact_past,pos_result,neg_result|any|Past; after prolonged process|n2_ageku,n4_te_kara|After long effort or deliberation a final result; positive or negative both fine.|何度も話し合った＿＿＿、合意に達した。|末に|After many discussions, we reached an agreement.|あげく is only for negative result; fails with positive result 合意.
n2_tokoro_ta|〜たところ|たら|N2|result|discovery|when I did; upon doing|V-ta|ところ|3|N|0|fact_past,surprise|diff|Past; discovery result|n2_totan,n4_tara_1|After trying something, an unexpected result is found; main clause past fact; no volition.|先生に相談した＿＿＿、すぐに解決した。|ところ|When I consulted the teacher, it was resolved immediately.|たとたん needs a sudden unintended event; fails for a deliberate action with discovered result.
n2_tsutsu_aru|〜つつある|つつあった|N2|tendency-change|ongoing-change|is in the process of; gradually becoming|V-masu-stem|つつ,ある|4|N|0|any|any|Present progress of change|n4_te_iku,n4_te_iru|Written; gradual change in progress; used with change verbs like 増える, 変わる.|社会は大きく変わり＿＿＿ある。|つつ|Society is undergoing big change.|ている is neutral progressive; lacks the written gradual-change nuance and cannot fill this.
n2_tsutsu_mo|〜つつも|つつ|N2|concession|but-still|although; while|V-masu-stem|つつ,も|4|N|-|emotion_eval|same|Same subject; contrasts action and attitude|n2_nagara_mo,n2_mono_no,n3_kuse_ni|Same subject; knowing something yet doing the opposite; written; guilt feeling.|体に悪いと知り＿＿＿、つい食べてしまう。|つつも|Although I know it's bad for me, I eat anyway.|くせに is critical of another person; fails for self-reflection in written style.
n2_nagara_mo|〜ながら(も)|ながらも|N2|concession|but-still|although; yet|V-masu-stem,i-adj,na-adj,N|なが,も|3|N|-|any|same|Same subject; state or action|n2_tsutsu_mo,n2_mono_no,n4_nagara|Contrast between two sides of the same subject; adjective and noun allowed, unlike つつも.|この部屋は狭い＿＿＿も、使いやすい。|ながら|Though small, this room is easy to use.|つつも attaches only to verbs; fails after い-adjective 狭い.
n2_te_kara_denai_to|〜てからでないと／〜てからでなければ|てからでなければ|N2|condition|prerequisite|not until; unless after|V-te|から,でない,と|3|N|0|neg_result|any|Main clause negative or impossible|n3_te_hajimete,n3_nai_uchi_ni|Only after an action can something happen; main clause usually can't or not allowed.|実物を見て＿＿＿でないと、買うかどうか決められない。|から|Unless I see the real thing, I can't decide whether to buy.|てはじめて is followed by a positive realization; fails with negative main clause.
n2_te_wa_te_wa|〜ては〜ては|ては|N2|tendency-change|repetition|again and again; repeatedly|V-te|は|2|N|-|any|same|Repeated cycle; same verbs paired|n5_tari_tari,n2_ppanashi|Alternating repeated actions, often wasteful; cycle of two actions.|書いて＿＿＿消し、書いて＿＿＿消しを繰り返した。|は…は|I wrote and erased, wrote and erased, over and over.|たり…たり lists examples; fails because the cyclical repetition is stressed.
n2_ni_tomonatte|〜に伴って／〜に伴い|にともなって,に伴う,に伴い|N2|tendency-change|parallel-change|along with; as|V-dict,N|に,ともなって|4|N|0|any|any|Change on both sides|n3_nitsurete,n3_nishitagatte,n3_totomoni|Change in A brings related change in B; formal; large-scale changes, not personal volition.|人口の増加＿＿＿、住宅不足が深刻になった。|に伴って|Along with population growth, housing shortage became serious.|につれて needs gradual change expressed by verb; weaker with a noun like 増加.
n2_ni_oujite|〜に応じて／〜に応じ|に応じた,に応じ|N2|condition|corresponding|in accordance with; depending on|N|に,応じて|4|N|0|any|any|B adjusts to A|n3_nitsurete,n2_shidai_2,n3_nishitagatte|B adjusts to match A (demand, need, situation); no change over time needed.|収入＿＿＿税金が決まる。|に応じて|Taxes are decided according to income.|に伴って expresses simultaneous change; fails when B is set to fit A.
n2_o_tooshite|〜を通じて／〜を通して|を通して,を通じた|N2|other|means-duration|through; via|N|を,通じて|3|N|0|any|any|Noun is medium or channel|n2_ni_wataru,n3_toshite|Means or medium (through) or an entire period (throughout).|インターネット＿＿＿友達ができた。|を通じて|I made friends through the internet.|にわたって shows range of time or space; fails for means or medium.
n2_ni_wataru|〜にわたって／〜にわたり|にわたる,にわたり|N2|extent-limit|range|over; throughout|N|に,わたって|4|N|0|any|any|Noun expresses a wide range|n2_o_tooshite,n2_ni_oite|Large range of time, space, number; often with 全, 約, 長期.|会議は三日間＿＿＿行われた。|にわたって|The meeting was held over three days.|を通じて stresses medium or whole span; fails for a plain range with action.
n2_ni_oite|〜において／〜における|における,においても|N2|other|location-field|in; at; in the field of|N|に,おいて|4|N|0|any|any|Formal で|n5_de,n3_nikanshite|Formal で for place, time, field; noun modification with における.|来月、東京＿＿＿国際会議が開かれる。|において|An international conference will be held in Tokyo next month.|に関して means about a topic; fails because place of event is expressed.
n2_wo_kikkake_ni|〜をきっかけに(して)|をきっかけとして,がきっかけで|N2|result|trigger|prompted by; triggered by|N,plain-form|を,に|3|N|0|fact_past|any|Past trigger then change|n2_wo_keiki_ni|Trigger starting a change or new action; trigger may be trivial.|友達の一言＿＿＿、勉強を始めた。|をきっかけに|Prompted by a friend's remark, I started studying.|を契機に is for major turning points; fails with a trivial trigger.
n2_wo_keiki_ni|〜を契機に(して)|を契機として|N2|result|trigger|taking the opportunity of|N|を,に|4|N|0|fact_past|any|Formal; turning point|n2_wo_kikkake_ni|Formal turning point triggering lasting change.|結婚＿＿＿、生活が大きく変わった。|を契機に|Marriage became the turning point and life changed greatly.|を通じて means through or via; fails because marriage is the trigger.
n2_dake_ni|〜だけに|なし|N2|cause|natural-consequence|precisely because; as expected|plain-form(na-adj/N+な)|だけ,に|3|N|0|emotion_eval,any|any|Present or past reason|n2_dake_atte,n3_okagede,n2_bakari_ni|Because of a special condition, result is natural or intensified; can be negative: all the more.|期待していた＿＿＿、失敗したときの落胆は大きかった。|だけに|Precisely because I had expected it, the disappointment of failing was large.|ばかりに blames one cause for a bad result; fails because the cause is expectation, not blame.
n2_dake_atte|〜だけあって／〜だけのことはある|だけのことはある,だけある|N2|cause|praise-expected|as expected of; worthy of|plain-form(na-adj/N+な),N|だけ,あって|3|N|+|emotion_eval,third_person_only|any|Present or past; praise only|n2_dake_ni|Praise: result matches one's status or effort; negative not allowed.|さすが専門家＿＿＿、説明がとてもわかりやすい。|だけあって|As expected of an expert, the explanation is very clear.|だけに can express bad outcomes; だけあって must be positive evaluation.
n2_bakari_ni|〜ばかりに|ばかりに|N2|cause|blame-single-cause|just because; all because|plain-form(na-adj/N+な)|ばかり,に|3|N|-|neg_result,emotion_eval|any|Past regret; bad result|n3_seide,n3_okagede,n2_dake_ni|Single cause led to bad result, speaker regrets; stronger than せいで.|嘘をついた＿＿＿、信用を失ってしまった。|ばかりに|Just because I lied, I lost trust.|おかげで is for good results; fails because a bad outcome follows.
n2_kara_koso|〜からこそ|からこそ|N2|cause|emphasized-reason|precisely because|plain-form|から,こそ|3|N|0|any|any|Reason emphasized as true cause|n2_dake_ni,n4_kara|Emphasizes the reason as the real, essential cause; positive tone typical.|あなたを信じている＿＿＿、本当のことを話すのだ。|からこそ|It's precisely because I trust you that I'm telling the truth.|だけに adds an expectation sense; fails because the reason is emphasized, not natural consequence.
n2_mono_dakara|〜ものだから／〜もので|もので,ものですから|N2|cause|excuse|because; the thing is|plain-form(na-adj/N+な)|もの,から|2|N|0|fact_past,emotion_eval,speaker_only|any|Past explanation; main clause is result|n4_node,n4_kara,n2_koto_dakara|Excuse or apology for an unintended outcome; cannot be followed by request or volition.|道が込んでいた＿＿＿、遅れてしまいました。|ものですから|The roads were crowded, so I'm late.|から could end with a command; fails here because the sentence is an apology excuse in polite form.
n2_koto_dakara|〜ことだから|ことだから|N2|cause|personality-prediction|knowing someone as he is; since|N|こと,だから|2|N|0|speaker_only,third_person_only|any|Present or future prediction|n3_ni_kimatte_iru|Since it's person X (known character), speaker predicts behavior; noun is a person.|時間に厳しい彼＿＿＿、きっと遅れないだろう。|のことだから|Since he's strict about time, he surely won't be late.|だけに stresses expectation-based result; fails because prediction of personal behavior is expressed.
n2_koto_kara|〜ことから|ことから,ところから|N2|cause|basis-for-naming|from the fact that|plain-form|こと,から|4|N|0|any|any|Basis stated as fact|n2_kara_suru_to|Reason for naming or judgment from one fact; often explains origin of names.|桜が多い＿＿＿、この通りは桜通りと呼ばれる。|ことから|Because there are many cherry trees, this street is called Sakura Street.|ので gives reason for volition; fails because origin-of-name explanation needs ことから.
n2_ijou_wa|〜以上(は)|以上は,からには|N2|cause|logical-obligation|since; now that|V-dict,V-ta,plain-form|以上,は|3|N|0|will_ok,emotion_eval|any|Present or past premise|n2_kara_ni_wa,n4_node|Since situation is X, responsibility or decision follows; strong obligation or determination.|約束した＿＿＿は、守らなければならない。|以上|Since I promised, I must keep it.|ので is neutral cause; cannot express strong obligation.
n2_kara_ni_wa|〜からには／〜からは|からは|N2|cause|logical-obligation|now that; since|V-dict,V-ta|から,には|3|N|0|will_ok,emotion_eval|same|Obligation or resolve in main clause|n2_ijou_wa,n4_node|Strong determination or duty following from an established fact.|やる＿＿＿、最後までやり抜く。|からには|Now that I'm doing it, I'll see it through to the end.|ので does not carry resolve; fails with a determined main clause.
n2_seika|〜せいか|せいか|N2|cause|vague-cause|maybe because|plain-form(na-adj/N+な),N+の|せい,か|2|N|-|fact_past,speaker_only|any|Past; uncertain cause|n3_seide,n3_okagede|Speaker guesses a negative cause; not sure; result is often bad.|疲れている＿＿＿、朝から頭が痛い。|せいか|Maybe because I'm tired, I've had a headache since morning.|せいで asserts the cause; fails because speaker is unsure.
n2_te_naranai|〜てならない|てしかたがない,てたまらない|N2|extent-limit|spontaneous-emotion|can't help feeling; unbearably|V-te,i-adj-ku,na-adj|て,ならない|3|N|0|emotion_eval,speaker_only|any|Present; speaker's feeling or sense|n3_te_tamaranai,n2_zu_ni_wa_irarenai,n3_te_shikata_ga_nai|Uncontrollable emotion or thought; only first person; verbs of feeling like 気になる.|試験の結果が気になっ＿＿＿。|てならない|I can't help worrying about the exam result.|ないではいられない concerns urge to act; fails with passive feelings like 気になる.
n2_ni_tsuki_1|〜につき（理由）|につき|N2|cause|notice-reason|due to; because of|N|に,つき|5|N|0|any|any|Formal written notices|n2_ni_tsuki_2,n4_node|On public signs: reason; stiff official style.|本日は定休日＿＿＿、休業いたします。|につき|Today is the regular holiday, so we are closed.|ので in sign is casual; につき is the fixed formal written pattern.
n2_ni_tsuki_2|〜につき（当たり）|あたり|N2|other|per-unit|per; for each|N,number|に,つき|4|N|0|any|any|Counts and prices|n3_goto_ni,n2_ni_tsuki_1|Per unit rate: 一人につき 2個; used with 一人, 一回.|入場券は一人＿＿＿一枚必要です。|につき|One ticket is required per person.|ごとに repeated intervals; fails because it is a per-person quota.
n2_mono_no|〜ものの|ものの|N2|concession|although|although; but|plain-form(na-adj/N+な)|もの,の|4|N|-|any|any|Past or present; second part contrasts|n2_nagara_mo,n2_ni_mo_kakawarazu,n3_kuse_ni|Admits fact but result is not as expected; no subject restriction; not for emotional criticism.|免許は取った＿＿＿、車を買う余裕はない。|ものの|I got my license, but I can't afford a car.|くせに has criticism tone and fails in a neutral statement of own situation.
n2_ni_mo_kakawarazu|〜にもかかわらず|にもかかわらず,にも関わらず|N2|concession|despite|despite; in spite of|plain-form,N|にも,かかわらず|4|N|-|any|any|Both clauses facts|n2_ni_kakawarazu,n2_mono_no,n3_kuse_ni|Strong contrast against expectations; formal; no condition-dependent meaning (cf. にかかわらず).|雨＿＿＿、試合は行われた。|にもかかわらず|Despite the rain, the match was held.|にかかわらず means regardless; fails since rain is not an alternative range.
n2_ni_kakawarazu|〜にかかわらず／〜にかかわりなく|にかかわりなく,に関わらず|N2|extent-limit|regardless|regardless of|N,V-dict,V-nai,i-adj|に,かかわらず|4|N|0|any|any|Opposites paired or range words|n2_wo_towazu,n2_ni_mo_kakawarazu,n2_ni_kagirazu|Regardless of opposites or range: 天候, 経験の有無, 好き嫌い.|経験の有無＿＿＿、誰でも応募できます。|にかかわらず|Anyone can apply regardless of experience.|にもかかわらず expresses contrary result; fails because no contrast with expectation.
n2_wo_towazu|〜を問わず|を問わず,は問わず|N2|extent-limit|regardless|regardless of; irrespective|N|を,問わず|4|N|0|any|any|Noun types or opposites|n2_ni_kakawarazu|Regardless of category: 年齢, 国籍, 昼夜, 男女; used in notices.|当店は昼夜＿＿＿営業しております。|を問わず|We are open day and night.|にもかかわらず expresses unexpected contrast; fails for regardless-of-category meaning.
n2_dokoro_ka|〜どころか|どころか|N2|extent-limit|far-from|far from; let alone|plain-form(na-adj/N+な)|どころ,か|3|N|-|surprise,emotion_eval|any|Present or past; opposite true|n2_bakari_ka,n2_dokoro_dewa_nai,n2_wa_mochiron|Not only X; the opposite or much more extreme is true; often negative follow-up.|彼は貯金する＿＿＿、借金ばかりしている。|どころか|Far from saving, he keeps borrowing.|ばかりか adds more of same direction; fails because the opposite is stated.
n2_dokoro_dewa_nai|〜どころではない|どころじゃない|N2|extent-limit|no-time-for|no way; not the time for|V-dict,N|どころ,では,ない|2|N|-|emotion_eval,speaker_only|any|Present; rejection|n2_dokoro_ka,n2_wa_tomokaku|Situation is too serious to allow X; rejecting an invitation or request.|試験前だから、遊ぶ＿＿＿。|どころではない|I have exams soon, so it's no time for playing.|どころか contrasts statements; fails because the speaker rejects an activity.
n2_bakari_ka|〜ばかりか／〜ばかりでなく|ばかりでなく|N2|addition|not-only|not only; moreover|plain-form(na-adj/N+な)|ばかり,か|3|N|0|any|any|Second element stronger|n3_dake_dewa_naku,n2_dokoro_ka,n2_wa_mochiron|Adds something more extreme; later part often with も; both elements same direction.|彼は英語＿＿＿、中国語も話せる。|ばかりか|He speaks not only English but also Chinese.|どころか denies the first element; fails because English is true.
n2_wa_mochiron|〜はもちろん／〜はもとより|もとより|N2|addition|not-only|not to mention; of course|N|は,もちろん|3|N|0|any|any|Noun then also-noun|n2_bakari_ka,n3_dake_dewa_naku|Obvious item X, plus something additional; 'もとより' more formal.|この店は日本人＿＿＿、外国人にも人気だ。|はもちろん|This shop is popular with foreigners, not to mention Japanese.|ばかりか needs plain form; fails after a bare noun.
n2_wo_hajime|〜をはじめ(として)|をはじめとする|N2|addition|leading-example|beginning with; including|N|を,はじめ|4|N|0|any|any|Typical item first, then others|n2_wa_mochiron,n2_wo_chuushin_ni|Gives a representative first member then others; ends with と or noun modification.|社長＿＿＿、全員が出席した。|をはじめ|Everyone, starting with the president, attended.|はもちろん emphasizes an obvious case; fails with rank representative example.
n2_wa_tomokaku|〜はともかく(として)|はともかくとして|N2|extent-limit|set-aside|setting X aside|N|は,ともかく|3|N|0|any|any|Second item more important|n2_wa_sate_oki,n2_dokoro_dewa_nai|Leave X aside for now; Y matters first; nuance: X is less important.|見た目＿＿＿、味は最高だ。|はともかく|Looks aside, the taste is the best.|はさておき postpones a topic; fails when contrasting two qualities.
n2_wa_sate_oki|〜はさておき|はさておいて|N2|extent-limit|set-aside|putting X aside|N|は,さておき|4|N|0|any|any|Topic shift|n2_wa_tomokaku|Set X aside for the moment and take up Y; shift of topic in speeches.|冗談＿＿＿、本当に困っているんです。|はさておき|Joking aside, I'm really in trouble.|はともかく compares two items; fails when merely shifting topic.
n2_nuki_de|〜抜きで／〜抜きに(は)|抜きには,抜きにして|N2|other|without|without; leaving out|N|で,に|3|N|0|any|any|Omission of the noun|n2_wo_nozoite|Doing something without an element normally included; 抜きには…ない is strong.|今日は堅苦しいことは＿＿＿で、楽しく飲みましょう。|抜き|Let's drink and enjoy without formalities today.|なしで is plainer; 抜きで has a flavor of leaving out an expected item.
n2_mo_kamawazu|〜もかまわず|もかまわず,にかまわず|N2|extent-limit|disregarding|without regard to|N,plain-form|も,かまわず|4|N|0|fact_past,emotion_eval,third_person_only|any|Past; someone disregards|n2_wo_towazu|Someone acts ignoring others' feelings or circumstances; often critical.|彼は人の目＿＿＿、大声で電話している。|もかまわず|He's talking on the phone loudly, not caring about people's eyes.|を問わず means regardless of types; fails because disregard of feelings is described.
n2_ni_kagitte|〜に限って|に限り|N2|extent-limit|singled-out|only; of all|N|に,限って|2|N|-|neg_result,emotion_eval|any|Past; unfortunate coincidence or trust|n2_ni_kagirazu,n2_ni_kagiri,n3_ni_kagiru|Unfortunate: just on that day trouble; also 'he of all people wouldn't'.|急いでいる日＿＿＿、電車が遅れる。|に限って|Of all days, the train is late on the day I'm in a hurry.|に限り restricts a limit in notices; fails because the sentence expresses bad luck.
n2_ni_kagirazu|〜に限らず|にかぎらず|N2|addition|not-limited|not only; not limited to|N|に,限らず|3|N|0|any|any|Noun then wider scope|n2_wa_mochiron,n2_ni_kakawarazu|Not limited to X but also Y; sometimes interchangeable with はもちろん.|この病気は子供＿＿＿、大人もかかる。|に限らず|This illness affects not only children but also adults.|にかかわらず means regardless of; fails because broadening is not about opposite pairs.
n2_ni_kagiri|〜に限り|に限って|N2|extent-limit|exclusive-offer|only for; limited to|N|に,限り|4|N|0|any|any|Notices, offers|n2_ni_kagitte,n3_ni_kagiru|Only in this case offers: 先着100名に限り. Stiff notice style.|本日＿＿＿、全品半額です。|に限り|Today only, everything is half price.|に限って expresses bad luck or trust; fails in a plain notice context.
n2_kagiri|〜限り|かぎり|N2|condition|as-long-as|as far as; as long as|V-dict,V-ta,V-te,N+の|限り|3|N|0|any|any|Scope or range|n2_nai_kagiri,n2_ni_kagiri|Within the range of: 知る限り, 見た限り; 'as long as' states a condition continuing.|私の知る＿＿＿、そんな事実はない。|限り|As far as I know, there is no such fact.|ないかぎり needs negative; fails with affirmative knowledge scope.
n2_nai_kagiri|〜ない限り|ないかぎり|N2|condition|unless|unless; as long as not|V-nai|ない,限り|3|N|-|neg_result|any|Main clause negative or unchanged|n2_kagiri|Unless X happens, Y stays the same; strong negative condition; no change without X.|努力しない＿＿＿、成功はできない。|限り|Unless you make an effort, you can't succeed.|ない限り fixed; なければ would also fit but milder.
n2_ni_kakete_wa|〜にかけては|にかけても|N2|standpoint-evaluation|skill-field|when it comes to|N|に,かけて,は|3|N|+|emotion_eval,third_person_only|any|Positive evaluation|n3_nitsuite,n2_dake_atte|Superlative ability in a field: no one beats him; positive evaluation of third person.|料理＿＿＿は、彼女に勝てる人はいない。|にかけて|When it comes to cooking, no one beats her.|について concerns topic; fails because ability is praised.
n2_ue_ni|〜上(に)|うえに|N2|addition|add-more|on top of; besides|plain-form(na-adj/N+な)|上,に|3|N|0|any|any|Both same direction|n2_bakari_ka,n2_ni_kuwaete,n3_dake_dewa_naku|Adds another point in the same direction (both good or both bad).|このカレーは辛い＿＿＿、高い。|上に|This curry is spicy and also expensive.|ばかりか needs stronger second; fails when simply listing two bad things.
n2_ni_kuwaete|〜に加えて／〜に加え|にくわえ|N2|addition|add-more|in addition to|N,V-dict|に,加えて|4|N|0|any|any|Noun plus another|n2_ue_ni,n2_bakari_ka|Formal addition: weather, temperature, fatigue; attaches to nouns.|大雪＿＿＿、強風の影響で電車が止まった。|に加えて|In addition to heavy snow, trains stopped because of strong wind.|上に requires plain form clause; fails after a bare noun.
n2_ni_soui_nai|〜に相違ない|にそういない|N2|possibility-judgment|strong-conjecture|no doubt; must be|plain-form,N|に,相違|5|N|0|speaker_only|any|Speaker's firm judgment|n3_ni_chigai_nai,n3_ni_kimatte_iru|Written, formal version of に違いない; strong judgment based on evidence.|これは彼の仕業＿＿＿。|に相違ない|This must be his doing.|に決まっている is spoken and assertive; fails in stiff written judgment.
n2_ni_hoka_naranai|〜にほかならない|にほかならない|N2|emphasis|nothing-but|nothing other than; none other than|N,plain-form|に,ほかならない|4|N|0|emotion_eval|any|Present; noun is the true reason|n2_ni_suginai,n2_kara_koso|Asserts that X is precisely the reason or identity; used with explaining reason.|成功の秘訣は、努力＿＿＿。|にほかならない|The secret of success is nothing other than effort.|にすぎない means merely; fails because effort is affirmed as essential.
n2_ni_suginai|〜に過ぎない|にすぎない|N2|extent-limit|merely|is merely; nothing more than|plain-form,N|に,すぎない|3|N|-|emotion_eval|any|Present; belittles|n2_ni_hoka_naranai,n5_dake|Downplays; X is only Y, not special; often with 単なる.|それは単なる噂＿＿＿。|に過ぎない|That is merely a rumor.|にほかならない emphasizes truth; fails because the noun is belittled.
n2_kanenai|〜かねない|かねない|N2|possibility-judgment|negative-possibility|might; is liable to|V-masu-stem|かね,ない|4|N|-|speaker_only,third_person_only|any|Present; bad outcome possible|n2_osore_ga_aru,n3_gachi,n3_gimi|Possibility of a bad outcome from someone's actions; negative result only.|そんなに飲むと、体を壊し＿＿＿。|かねない|If you drink that much, you could ruin your health.|がちだ is habitual tendency; fails because a specific bad possibility is stated.
n2_kaneru|〜かねる|かねます|N2|possibility-judgment|polite-refusal|cannot; unable to|V-masu-stem|かね,る|4|N|0|speaker_only|any|Present; polite refusal|n2_nai_wake_ni_wa_ikanai,n2_you_ga_nai|Polite refusal because of difficulty: お答えしかねます; negative meaning though verb is affirmative.|その件についてはお答え＿＿＿ます。|しかね|I'm afraid I can't answer on that matter.|かねない is the opposite possibility; fails because the meaning is refusal.
n2_osore_ga_aru|〜おそれがある|恐れがある|N2|possibility-judgment|risk|there is a risk of; may|V-dict,N+の|おそれ,が|4|N|-|any|any|Present; bad outcomes only|n2_kanenai,n3_gachi|Written warning of possible negative event; not for good outcomes.|台風が接近しており、浸水の＿＿＿。|おそれがある|A typhoon is approaching, and there is a risk of flooding.|かねない needs V-masu and a person's action; fails with noun 浸水の.
n2_ka_no_you_da|〜かのようだ|かのように,かのような|N2|appearance|as-if|as if; as though|plain-form|か,ようだ|3|N|0|any|any|Counterfactual comparison|n4_you_da|Describes something that is not true as if it were; stronger than ようだ.|彼は何も知らない＿＿＿ように振る舞った。|かの|He behaved as if he knew nothing.|ような fits a similar comparison but cannot attach to a full clause with か.
n2_mai_1|〜まい（否定の意志）|まい|N2|intention-will|negative-volition|will never; not going to|V-dict|まい|5|N|0|speaker_only|same|Written or old-fashioned; first person only|n2_mai_2,n4_nai_tsumori|Strong negative resolve of speaker: もう二度としまい; written.|二度とこんな失敗はする＿＿＿。|まい|I will never make such a mistake again.|ないつもり is neutral; fails when the register is a solemn written vow with plain verb.
n2_mai_2|〜まい（否定の推量）|まいか|N2|possibility-judgment|negative-conjecture|probably not; surely not|V-dict,i-adj,na-adj|まい|5|N|0|speaker_only,third_person_only|any|Written; third person|n2_mai_1,n4_darou|Probably not; written formal; often with だろう / であろう / まいか.|彼はまさか来る＿＿＿と思う。|まい|I think he surely won't come.|ないだろう is plain; まい here is stiff and written.
n2_to_kangaerareru|〜と考えられる|と思われる|N2|possibility-judgment|written-inference|it is thought that|plain-form|と,考えられる|4|N|0|speaker_only|any|Present; passive of think|n3_ni_chigai_nai,n2_ni_soui_nai|Academic hedge; passive; avoids personal 'I think'.|この現象は気温の上昇が原因だ＿＿＿。|と考えられる|This phenomenon is thought to be caused by rising temperature.|にほかならない asserts without hedge; fails in academic hedged style.
n2_zaru_wo_enai|〜ざるを得ない|ざるをえない|N2|obligation|forced-action|have no choice but to|V-nai-stem|ざる,を,得ない|4|N|-|speaker_only|any|Present; する→せざる|n2_nai_wake_ni_wa_ikanai,n2_hoka_nai,n3_wake_ni_wa_ikanai|Force of circumstance, reluctantly do; する becomes せざる.|会社の命令なので、転勤＿＿＿。|せざるを得ない|It's the company's order, so I have no choice but to transfer.|ほかない lacks the ざる form and 'する' becomes しない; wrong connection.
n2_zu_ni_wa_irarenai|〜ずにはいられない／〜ないではいられない|ないではいられない|N2|obligation|irresistible-urge|can't help but|V-nai-stem,V-nai|ず,に,は,いられない|3|N|0|speaker_only|any|Present; uncontrollable urge|n2_te_naranai,n2_zaru_wo_enai|Cannot suppress an impulse to act; many examples with 笑う, 泣く, 言う.|あの映画を見ると、泣か＿＿＿。|ずにはいられない|When I watch that movie, I can't help crying.|てならない is for passive feelings; fails with volitional action 泣く.
n2_te_wa_irarenai|〜てはいられない／〜ていられない|ていられない|N2|obligation|cannot-remain|can't afford to; can't keep|V-te|て,は,いられない|2|N|-|speaker_only|any|Present; urgent situation|n2_dokoro_dewa_nai,n2_zu_ni_wa_irarenai|Situation prevents staying idle: じっとしていられない; urgency.|火事だと聞いて、座って＿＿＿。|はいられない|Hearing there was a fire, I couldn't sit still.|ずにはいられない is irresistible impulse; fails when expressing not able to remain idle.
n2_nai_wake_ni_wa_ikanai|〜ないわけにはいかない|わけにはいかない|N2|obligation|must-do|can't not do; have to|V-nai|ない,わけ,に,は,いかない|3|N|0|speaker_only|any|Present; social obligation|n2_zaru_wo_enai,n3_wake_ni_wa_ikanai,n2_hoka_nai|Social or moral duty makes it impossible not to; double negative.|上司に誘われたので、行か＿＿＿。|ないわけにはいかない|My boss invited me, so I can't not go.|わけにはいかない alone means can't do; double negative gives the opposite sense.
n2_hoka_nai|〜よりほかない／〜ほかない|よりほかない,より仕方がない,しかない|N2|obligation|only-option|no choice but; only way|V-dict|より,ほか,ない|3|N|0|speaker_only|any|Present; last resort|n2_zaru_wo_enai,n3_shika_nai|Only remaining option; dictionary form plain; no negative stem needed.|もう時間がない。急いで走る＿＿＿。|ほかない|There's no time left. All I can do is run.|ざるを得ない needs ない stem ず; fails because 走る stays dictionary form.
n2_gatai|〜がたい|がたい|N2|possibility-judgment|difficult-to|hard to; difficult to|V-masu-stem|がたい|4|N|-|emotion_eval|any|Present; mental difficulty|n2_you_ga_nai,n3_zurai,n2_kaneru|Emotionally or mentally hard to do: 信じがたい, 理解しがたい; not physical difficulty.|彼の行動は理解し＿＿＿。|がたい|His behavior is hard to understand.|づらい is for physical or discomfort difficulty; fails with abstract mental verbs.
n2_you_ga_nai|〜ようがない／〜ようもない|ようもない|N2|possibility-judgment|impossible-no-way|no way to; cannot possibly|V-masu-stem|よう,が,ない|3|N|-|emotion_eval|any|Present; no means exist|n2_gatai,n2_kaneru,n2_you_ni_mo_nai|There's no means to do it; connects to V-masu; contrasts with がたい.|連絡先がわからなければ、連絡し＿＿＿。|ようがない|If I don't know the contact info, there's no way to contact them.|がたい is mental difficulty; fails because the issue is lack of means.
n2_uru|〜得る／〜得ない|える,うる,えない|N2|possibility-judgment|possible|can; possible to|V-masu-stem|得る|4|N|0|any|any|Dict has two readings うる／える|n2_kanenai,n4_koto_ga_dekiru|Possibility: あり得る, 考え得る; negative 得ない (えない).|そんなことは起こり＿＿＿ない。|得|Such a thing cannot happen.|できる cannot attach to V-masu stem; fails since pattern is V-masu+得ない.
n2_you_ni_mo_nai|〜ようにも〜ない|ようにも|N2|possibility-judgment|impossible-despite-trying|even if one wants to, cannot|V-dict,V-vol|よう,に,も|3|N|-|emotion_eval|same|Present; wish blocked|n2_you_ga_nai,n2_kaneru|Want to do but can't because of circumstances: 行こうにも行けない.|行こう＿＿＿行け＿＿＿。|にも…ない|Even if I wanted to go, I can't because of a fever.|ようがない lacks the 'want to but can't' sense with volitional form.
n2_made_mo_nai|〜までもない|までもない|N2|extent-limit|unnecessary|no need to; needless|V-dict|まで,も,ない|3|N|0|any|any|Present; unnecessary|n3_koto_wa_nai,n2_ni_koshita_koto_wa_nai|No need to do because obvious: 言うまでもない, 説明するまでもない.|こんな簡単なことは、説明する＿＿＿。|までもない|This is so easy that there is no need to explain.|ことはない is also close; までもない stresses obviousness.
n2_ni_koshita_koto_wa_nai|〜に越したことはない|にこしたことはない|N2|standpoint-evaluation|better-to|nothing better than; best to|V-dict,i-adj,N|に,越した,こと,は,ない|3|N|+|speaker_only|any|Present; general advice|n3_beki|Advice: it's better to do it; stress is on 'nothing is better' in general terms.|何事も早めに準備する＿＿＿。|に越したことはない|It's best to prepare everything early.|べきだ is duty; に越したことはない is advice with 'better'.
n2_te_de_mo|〜てでも|てでも|N2|emphasis|at-all-costs|even if it means; even by|V-te,N|て,でも|3|N|0|will_ok|same|Strong will|なし|Resolve at any cost; drastic means: 借金してでも, 無理をしてでも.|借金し＿＿＿、夢を実現させたい。|てでも|I want to realize my dream even if I have to borrow money.|ても is plain concession; てでも states determined means.
n2_te_koso|〜てこそ|てこそ|N2|emphasis|only-when|only when; it is only by|V-te|て,こそ|4|N|+|emotion_eval|any|Present; positive truth|n3_te_hajimete,n3_koso|Only by doing X can true value appear; positive statements.|苦労し＿＿＿、人は成長する。|てこそ|Only by experiencing hardship do people grow.|てはじめて is realization after the fact; てこそ asserts general truth.
n2_nai_koto_ni_wa|〜ないことには|ないことには|N2|condition|prerequisite|unless; without doing|V-nai,i-adj-ku,N|ない,こと,に,は|3|N|-|neg_result|any|Main clause negative|n2_nai_kagiri,n2_te_kara_denai_to|Unless X, Y can't be done; main clause negative or unresolved.|食べてみ＿＿＿、味はわからない。|ないことには|Unless I try eating it, I won't know the taste.|ない限り suggests continuing situation; fails because a one-time trial is the prerequisite.
n2_mono_nara|〜ものなら|ものなら|N2|condition|if-possible|if only; if one could|V-dict,V-potential|もの,なら|3|N|0|will_ok,emotion_eval|any|Present; unlikely situation|n2_kurai_nara,n4_nara|If it were possible (unlikely): 行けるものなら行きたい; or threat with V-dict.|できる＿＿＿、もう一度やり直したい。|ものなら|If I could, I'd like to start over.|くらいなら compares worse option; fails with plain wish.
n2_kurai_nara|〜くらいなら／〜ぐらいなら|ぐらいなら|N2|condition|rather-than|rather than; if I must|V-dict|くらい,なら|2|N|-|speaker_only|same|Present; preference|n2_mono_nara,n4_nara|Extreme comparison: X is worse than Y; rather do Y than X.|あんな会社で働く＿＿＿、辞めたほうがましだ。|くらいなら|Rather than work at such a company, it's better to quit.|ものなら expresses hypotheticals; fails with 'rather than' comparison.
n2_mono_ka|〜ものか／〜もんか|もんか|N2|emphasis|strong-denial|no way; never|V-dict,plain-form|もの,か|1|Y|0|speaker_only|any|Present; rhetorical denial|n3_wake_ga_nai|Spoken strong denial; often with 絶対に; rhetorical.|あんな人に負ける＿＿＿。|ものか|No way I'd lose to a person like that.|わけがない is neutral logic; ものか adds emotional defiance.
n2_mono_ga_aru|〜ものがある|ものがある|N2|standpoint-evaluation|feeling|there is something; has a quality|V-dict,i-adj,V-te|もの,が,ある|3|N|+|emotion_eval|any|Present; evaluative|n2_dake_atte,n2_to_iu_mono_da|Speaker's impression: 心を打つものがある; impressed by an unnameable quality.|彼の演奏には、人を感動させる＿＿＿。|ものがある|His performance has something that moves people.|ことがある is experience; fails because the sentence expresses an impression.
n2_koto_ka|〜ことか|ことか|N2|emphasis|exclamation|how much; how very|plain-form|こと,か|3|N|0|emotion_eval,speaker_only|any|Present or past; exclamatory|n2_koto_ni_wa,n2_mono_ga_aru|Exclamation with question word: どんなに〜ことか; how I have…!|あなたに会えてどんなに嬉しい＿＿＿。|ことか|How happy I am to see you!|ことに(は) comes before the emotion; fails because the emotion adjective is already stated.
n2_koto_ni_wa|〜ことに(は)|ことに|N2|emphasis|emotion-first|what is strange/surprising is|V-ta,i-adj,na-adj+な|こと,に,は|3|N|0|emotion_eval,speaker_only|any|Emotion comes first; fact follows|n2_koto_ka,n2_to_iu_mono_da|Emotion adjective first then the fact: 驚いたことに; speaker feeling.|驚いた＿＿＿、犯人は彼の友人だった。|ことに|Surprisingly, the criminal was his friend.|ことか is exclamation; fails because the fact is stated afterwards.
n2_to_iu_mono_da|〜というものだ|ってものだ|N2|standpoint-evaluation|assertion|that's what it is; is just|plain-form|と,いう,もの,だ|3|N|0|speaker_only|any|Present; speaker's judgment|n2_to_iu_mono_dewa_nai,n3_mono_da|Speaker's assertive judgment: it is surely so; opinion.|努力しないで結果を求めるのは、虫がいいという＿＿＿。|ものだ|Seeking results without effort is just being selfish.|ものだ without という is general truth; という adds judgment.
n2_to_iu_mono_dewa_nai|〜というものではない／〜というものでもない|ものでもない|N2|standpoint-evaluation|not-necessarily|it's not that; not necessarily|plain-form|と,いう,もの,では,ない|3|N|-|speaker_only|any|Present; refutes assumption|n2_to_iu_mono_da,n3_wake_dewa_nai|Refutes a common assumption: 高ければいいというものではない.|値段が高ければいい＿＿＿。|というものではない|It's not that expensive is always good.|わけではない is partial negation of fact; 'というものではない' refutes opinion.
n2_you_dewa|〜ようでは|ようじゃ|N2|condition|negative-evaluation|if you are like that|V-dict,V-nai,plain-form|よう,では|2|N|-|speaker_only|any|Present; negative prediction|n2_te_wa_irarenai,n2_nai_koto_ni_wa|If such a thing is true, a negative outcome; scolding.|これくらいで音を上げる＿＿＿、先が思いやられる。|ようでは|If you give up at this, the future looks worrying.|ないことには is a condition for achievement; ようでは expresses criticism.
n2_you_ni_yotte_wa|〜ようによっては|ようによっては|N2|condition|depends-on-manner|depending on how|V-masu-stem|よう,に,よって,は|3|N|0|any|any|Present; manner|n2_shidai_2,n3_niyotte|Depending on the way of doing it, the result varies: 考えようによっては.|考え＿＿＿は、これもいい経験だ。|ようによって|Depending on how you think, this is also a good experience.|次第 needs noun; ようによっては attaches to V-masu.
n2_ni_shiro|〜にしろ／〜にせよ／〜にしても|にせよ,にしても|N2|concession|even-if|even if; whether or not|plain-form,N|に,しろ|4|N|0|speaker_only|any|Hypothetical or fact; main clause is judgment|n3_toshite_mo,n3_nishitemo,n2_tatte_tokoro|Even granting X, Y still holds; admits a premise; used for judgment, not for events.|いくら忙しい＿＿＿、連絡くらいはするべきだ。|にしろ|However busy you are, you should at least get in touch.|たところで leads to a futile result; fails because main clause is advice.
n2_ni_shiro_ni_shiro|〜にしろ〜にしろ／〜にせよ〜にせよ|にせよ〜にせよ,にしても〜にしても|N2|extent-limit|either-or|whether A or B|N,V-dict,i-adj|にしろ|4|N|0|any|any|Two contrasting items|n2_wo_towazu,n2_ni_kakawarazu,n2_yara_yara|Whichever of two cases; main clause holds for both; written.|賛成＿＿＿反対＿＿＿、まず意見を聞こう。|にしろ…にしろ|Whether for or against, let's hear opinions first.|やら〜やら lists examples that burden; fails because the two are contrasting options.
n2_ni_shitemireba|〜にしてみれば／〜にすれば／〜にしたら|にしたら,にすれば|N2|standpoint-evaluation|viewpoint|from the viewpoint of|N|に,して,みれば|3|N|0|emotion_eval,third_person_only|any|Present; person's perspective|n3_nitotte,n2_kara_suru_to|From the person's standpoint: noun is a person; emphasizes their feelings.|親＿＿＿、子供はいつまでも子供だ。|にしてみれば|To a parent, a child is always a child.|にとって is neutral standpoint; にしてみれば imagines that person's feelings.
n2_kara_shite|〜からして|からして|N2|standpoint-evaluation|representative-example|judging from; even (the very)|N|から,して|3|N|-|emotion_eval|any|Present; noun is typical|n2_kara_suru_to,n2_kara_miru_to|Takes an extreme or typical example: even X is so, so all else is.|この店は、店員の態度＿＿＿気に入らない。|からして|I dislike this shop starting from the clerks' attitude.|からすると is a viewpoint judgement; からして highlights a first example.
n2_kara_suru_to|〜からすると／〜からすれば|からすれば|N2|standpoint-evaluation|basis-judgment|judging from; from the standpoint of|N|から,する,と|3|N|0|speaker_only|any|Present; judgement|n2_kara_miru_to,n2_kara_shite|Judgement based on evidence or standpoint; can be a person's view.|あの態度＿＿＿、彼は反対のようだ。|からすると|Judging from that attitude, he seems to be opposed.|からして picks a first example; fails because the attitude is overall basis.
n2_kara_miru_to|〜から見ると／〜から見れば|から見て|N2|standpoint-evaluation|viewpoint|from the viewpoint of|N|から,見ると|3|N|0|speaker_only|any|Present; perspective|n2_kara_suru_to,n2_ni_shitemireba|View from a position or perspective: 外国人から見ると; includes visual sense.|外国人＿＿＿、日本の習慣は不思議だ。|から見ると|From a foreigner's view, Japanese customs are strange.|からすると has same meaning but also judgement; fails when a pure viewpoint noun and test excludes it.
n2_wo_chuushin_ni|〜を中心に(して)|を中心として|N2|extent-limit|centered-on|centering on|N|を,中心,に|3|N|0|any|any|Noun is center|n2_wo_hajime,n2_wo_moto_ni|Centered on X: activity or area with X as core.|駅＿＿＿、店が並んでいる。|を中心に|Shops line up centered on the station.|をはじめ lists representatives; fails because center is the area.
n2_wo_moto_ni|〜をもとに(して)|をもとにして|N2|other|based-on|based on; using as a basis|N|を,もと,に|3|N|0|any|any|Material, data, story|n2_ni_motozuite,n2_ni_sotte|Use X as raw material to make Y: 小説をもとに映画を作る.|実話＿＿＿、映画が作られた。|をもとに|A movie was made based on a true story.|に基づいて means follows rules or facts; fails when material is adapted.
n2_ni_motozuite|〜に基づいて／〜に基づき|に基づく,にもとづき|N2|other|in-accordance|based on; in accordance with|N|に,基づいて|4|N|0|any|any|Law, rules, data|n2_wo_moto_ni,n2_ni_sotte|Judgment or action grounded on rules, facts, data.|調査結果＿＿＿、計画を立てた。|に基づいて|We made a plan based on the survey results.|に沿って means along guidelines; fails because grounding in data is meant.
n2_ni_sotte|〜に沿って／〜に沿い|にそった|N2|other|along|along; in line with|N|に,沿って|4|N|0|any|any|Roads, policy, plan|n2_ni_motozuite,n2_wo_moto_ni|Along physical line or in line with plan, policy, expectations.|川＿＿＿歩いて駅まで行った。|に沿って|I walked along the river to the station.|を通じて means through; fails when physical line is followed.
n2_ni_kotaete|〜に応えて／〜に応え|にこたえて|N2|other|response|in response to|N|に,応えて|4|N|+|pos_result|any|Past response to expectation|n2_ni_oujite,n2_ni_mukete|Respond to expectation or request: 期待に応えて, 声援に応えて.|ファンの声援＿＿＿、歌手は手を振った。|に応えて|In response to the fans' cheers, the singer waved.|に応じて shows proportion; fails for answering an expectation.
n2_ni_mukete|〜に向けて／〜に向かって|に向かって,に向け|N2|extent-limit|direction-goal|toward; aimed at|N|に,向けて|3|N|0|any|any|Goal or direction|n2_ni_sakidatte|Directed toward a goal (exam, event) or physical direction.|試験＿＿＿、毎日勉強している。|に向けて|I'm studying every day toward the exam.|に先立って means before an event; fails because ongoing preparation toward a goal.
n2_wo_komete|〜を込めて|をこめて|N2|other|with-feeling|with; putting (heart) into|N|を,込めて|3|N|+|any|any|Feelings noun|n2_ni_kotaete|With emotion put into an act: 愛を込めて, 心を込めて.|感謝の気持ち＿＿＿、手紙を書いた。|を込めて|I wrote a letter with feelings of gratitude.|をもとに uses as basis; fails because feelings are put into the act.
n2_no_moto_de|〜のもとで／〜のもとに|のもと|N2|other|under|under; in the condition of|N|の,もと,で|4|N|0|any|any|Guidance or condition|n2_wo_moto_ni,n2_ni_oite|Under the guidance or conditions: 先生の指導のもとで; 〜のもとに as rule.|田中先生の指導＿＿＿、研究を進めた。|のもとで|I advanced my research under Professor Tanaka's guidance.|をもとに means material; fails because it is under someone's leadership.
n2_ni_kakawaru|〜にかかわる|にかかわる,に関わる|N2|standpoint-evaluation|affect|concern; affect|N|に,かかわる|4|N|-|any|any|Serious matter|n2_ni_kakawarazu,n3_nikanshite|Directly affects something serious: life, reputation: 命にかかわる.|この病気は命＿＿＿。|にかかわる|This disease affects your life.|に関して means about; fails because serious effect is expressed.
n2_ni_hanshite|〜に反して／〜に反し|に反する,に反した|N2|contrast|against-expectation|contrary to|N|に,反して|4|N|0|any|any|Expectation, prediction|n3_nitaishite,n2_ni_mo_kakawarazu,n2_hanmen|Result contrary to expectation; noun is 予想, 期待, 規則.|予想＿＿＿、結果は大差だった。|に反して|Contrary to expectations, the result was a big gap.|に対して contrasts two items; fails because expectation noun requires に反して.
n2_hanmen|〜反面／〜半面|半面|N2|contrast|other-side|on the other hand|plain-form(na-adj/N+な)|反面|3|N|0|any|same|Same subject; two sides|n3_ippoude,n3_nitaishite,n2_nagara_mo|Same subject has both positive and negative sides; no change of subject.|便利な＿＿＿、費用がかかる。|反面|It's convenient, but on the other hand it costs money.|一方で can switch subjects; 反面 stays with same subject and opposite qualities.
n2_wo_megutte|〜をめぐって／〜をめぐる|をめぐる|N2|topic-regarding|controversy|over; concerning|N|を,めぐって|4|N|0|any|any|Dispute or issue|n3_nitsuite,n3_nikanshite,n3_nitaishite|Argument, conflict revolving around an issue; need active debates.|遺産＿＿＿、親戚が争っている。|をめぐって|Relatives are fighting over the inheritance.|について is neutral topic; fails because conflict revolves around the issue.
n2_wo_nozoite|〜を除いて／〜を除き|をのぞき|N2|extent-limit|exception|except for|N|を,除いて|3|N|0|any|any|Noun excluded|n2_wo_hajime,n2_wo_towazu|Everything except X; excluded noun.|日曜日＿＿＿、毎日営業しています。|を除いて|We are open every day except Sundays.|を問わず means regardless; fails because one day is excluded.
n2_to_wa_ie|〜とはいえ|とはいうものの,といえども|N2|concession|even-so|though; even so|plain-form|と,は,いえ|4|N|-|any|any|Past or present facts|n2_to_itte_mo,n2_mono_no,n2_ni_mo_kakawarazu|Admit fact but add exception; formal: 春とはいえ、まだ寒い.|春＿＿＿、まだ寒い日が続く。|とはいえ|Though it's spring, cold days continue.|といっても is spoken and downplays; とはいえ is formal.
n2_to_itte_mo|〜といっても|といっても|N2|concession|downplay|although; even so|plain-form|と,いって,も|2|N|-|any|any|Speaker corrects expectation|n2_to_wa_ie,n2_mono_no|Qualifies a statement because listener may overestimate; usually followed by actual modest level.|料理が得意だ＿＿＿、簡単なものだけだ。|といっても|I say I'm good at cooking, but only simple dishes.|とはいえ is formal; fails in spoken downplay.
n2_tatte_tokoro|〜たところで|たって|N2|concession|futile|even if; no use|V-ta|ところ,で|3|N|-|neg_result,emotion_eval|any|Main clause negative futility|n2_ni_shiro,n2_mono_no,n4_temo|No matter how much you do X, it is useless; main clause negative.|今から急いだ＿＿＿、間に合わないだろう。|ところで|Even if we hurry now, we won't make it.|にしろ admits premise, not futility; fails because futile result is stated.
n2_yara_yara|〜やら〜やら|やら|N2|example-listing|burdensome-list|and what with; things like|N,V-dict,i-adj|やら|2|N|-|emotion_eval|any|Present or past; overload|n5_tari_tari,n2_ni_shiro_ni_shiro|Lists examples, often a heap of troubles; speaker feels overwhelmed.|宿題＿＿＿試験勉強＿＿＿で、毎日忙しい。|やら…やら|What with homework and exam study, I'm busy every day.|たりたり gives two actions; やら expresses overwhelming list.
n2_ppanashi|〜っぱなし|っぱなし|N2|tendency-change|left-as-is|left as it is; keeps on|V-masu-stem|っぱなし|2|N|-|emotion_eval|any|Past or present; negligence|n3_mama,n3_gachi,n2_te_wa_te_wa|State continues unattended (negligence); or an action continues too long: 立ちっぱなし.|電気をつけ＿＿＿で寝てしまった。|っぱなし|I fell asleep leaving the light on.|まま also means as is but not negligent; っぱなし is negative.
n2_nuku|〜抜く|抜く|N2|extent-limit|do-through|to the end; thoroughly|V-masu-stem|抜く|3|N|+|any|any|Past or present|n3_kiru|Complete something difficult through hardship: やり抜く, 耐え抜く, 走り抜く.|最後まで頑張り＿＿＿、優勝した。|抜いて|He persevered to the end and won.|切る means complete or exhaust; 抜く stresses perseverance through hardship.
n2_ge|〜げ|げ|N2|appearance|looks-like|looking; seems|i-adj-stem,na-adj,V-masu-stem|げ|3|N|0|any,third_person_only|any|Third person's feelings; not first person|n4_souda_1,n3_ppoi|Outward appearance of emotion: 悲しげ, 楽しげ; speaker doesn't say 'I'.|少女は悲し＿＿＿な顔をしていた。|げ|The girl looked sad.|そうだ also fits a bare stem; げ is fixed with certain adjectives.
n2_kiri|〜きり|きり|N2|other|only-since|since; just that|V-ta,N|きり|2|N|-|emotion_eval|any|Past; no further event|n2_te_irai|After a past event, the expected next thing never occurred: 行ったきり帰らない.|彼は出かけた＿＿＿、戻ってこない。|きり|He went out and never came back.|てから says 'after'; きり stresses nothing happens afterward.
n2_koto_naku|〜ことなく|ことなく|N2|other|without|without doing|V-dict|こと,なく|4|N|0|any|same|Same subject|n3_zu_ni,n2_zu_ni_sumu|Without doing X, continue; written: 休むことなく働く.|彼は休む＿＿＿働き続けた。|ことなく|He kept working without taking a rest.|ずに lacks written tone; ことなく is formal and for continuing actions.
n2_zu_ni_sumu|〜ずに済む／〜ないで済む|なくて済む|N2|result|avoid|manage without; not need to|V-nai-stem,V-nai|ず,に,済む|2|N|+|pos_result|any|Result positive|n4_nakute_mo_ii,n2_koto_naku|You don't have to do X (relief); avoids unpleasant action.|傘を持っていたので、濡れ＿＿＿済んだ。|ずに|Because I had an umbrella, I didn't get wet.|ことなく means continuing without; fails because relief from unpleasant is meant.
n2_ue_de_1|〜上で（後）|うえで,上での|N2|time|after-doing|after; upon doing|V-ta,N+の|上,で|4|N|0|will_ok|same|Past form; follows prerequisite|n2_te_kara_denai_to,n2_sai_ni|After completing X, decide Y; X is prerequisite for judgement.|資料をよく読んだ＿＿＿、決めてください。|上で|Please decide after reading the materials well.|てから is simple order; 上で stresses prerequisite for decision.
n2_ue_de_2|〜上で（判断・場面）|うえでは|N2|time|in-doing|in doing; when|V-dict,N+の|上,で|4|N|0|any|any|Dict form; in the course of|n2_ue_de_1,n2_ni_oite|In the process of doing X, there is/ matters: 生活する上で.|生活する＿＿＿、お金は大切だ。|上で|In living, money is important.|上に adds another item; fails because in the course of living is meant.
n2_ue_jou|〜上（じょう）|上,じょう|N2|other|regarding-aspect|from the standpoint of|N|上|4|N|0|any|any|Noun then 上|n2_kara_miru_to,n3_nitsuite|From the aspect of N: 健康上, 仕事上, 法律上.|健康＿＿＿の理由で、会を欠席した。|上|I was absent from the meeting for health reasons.|について is topic; 上 shows aspect.
n2_koto_wa_ga|〜ことは〜が|ことはことだが|N2|concession|admit-but|it is true that; but|V-dict,V-ta,i-adj|こと,は|2|N|-|any|any|Same verb repeated|n2_mono_no,n2_ni_mo_kakawarazu|Concede: it is so but; same word repeated: 行くことは行ったが.|読んだ＿＿＿読んだ＿＿＿、内容は覚えていない。|ことは…が|I did read it, but I don't remember the content.|ものの needs different word; ことは repeats the same verb.
n2_amari|〜あまり(に)|あまりの|N2|cause|excess-cause|so much that|V-dict,N+の,na-adj|あまり,に|3|N|-|neg_result,emotion_eval|any|Past; extreme emotion leads result|n2_ageku|Excessive feeling leads to unusual result: 緊張のあまり, 喜びのあまり.|嬉しさの＿＿＿、涙が出てしまった。|あまり|I was so happy that tears came out.|あげく is after long trouble; fails because extreme emotion caused the result.
n2_tokoro_wo_miru_to|〜ところを見ると|ところから見ると|N2|possibility-judgment|inference|judging from the fact|plain-form|ところ,を,見る,と|3|N|0|speaker_only,third_person_only|any|Present inference|n2_kara_suru_to,n3_ni_chigai_nai|Infer from observed fact: 笑っているところを見ると、良い知らせだったようだ.|彼女が笑っている＿＿＿、いい結果だったのだろう。|ところを見ると|Judging from her smile, the result must have been good.|からして picks an example; fails because an inference is drawn from fact.
n2_ka_ina_ka|〜か否か／〜か(どうか)|か否か|N2|other|whether-or-not|whether or not|plain-form,N|か,否か|4|N|0|any|any|Embedded question|n4_ka_dou_ka|Formal 'whether or not' in written style; noun or plain form precedes.|参加する＿＿＿は、明日までに連絡してください。|か否か|Please tell us by tomorrow whether or not you will participate.|かどうか is spoken; 否か is the stiff written pair.
n2_nomi|〜のみ|のみ,のみならず|N2|extent-limit|only|only; just|N,V-dict|のみ|5|N|0|any|any|Written; not spoken|n5_dake,n3_dake_dewa_naku|Written 'only' (same as だけ but stiff): 関係者のみ入場可.|入場できるのは関係者＿＿＿です。|のみ|Only people concerned can enter.|だけ is neutral; のみ is the stiff form used on written notices.
n2_te_miseru|〜てみせる|てみせる|N2|intention-will|determined-show|will show; to demonstrate|V-te|て,みせる|3|N|+|will_ok,emotion_eval|same|Speaker's determination|n4_te_miru,n2_te_de_mo|Strong resolve to prove ability, or demonstrate an action to someone.|今度こそ合格し＿＿＿。|てみせる|This time I'll definitely pass, you'll see.|てみる means try; fails because resolve to prove is expressed.
n2_ni_itaru_made|〜に至るまで|にいたるまで|N2|extent-limit|up-to-even|down to; even|N|に,至る,まで|4|N|0|any|any|Noun at far end of range|n3_ni_kakete|Extent covers everything up to the extreme: 細部に至るまで.|この絵は細部＿＿＿丁寧に描かれている。|に至るまで|This painting is carefully drawn down to the details.|にわたって is range over time or space; fails because the extreme end item is emphasized.
n2_you_dewa_nai_ka|〜(よ)うではないか|ようじゃないか|N2|intention-will|exhortation|let's; shall we|V-vol|う,よう,ではないか|4|N|0|will_ok|same|Exhortation to group|n5_mashou,n2_te_miseru|Speech-style call to action: 頑張ろうではないか; not for casual invitation.|皆で協力して、問題を解決し＿＿＿。|ようではないか|Let's work together and solve the problem.|ましょう is neutral; ではないか is oratorical.
n2_no_dewa_nai_darou_ka|〜のではないだろうか|のではないでしょうか|N2|possibility-judgment|soft-assertion|isn't it that; I wonder if|plain-form|のではないだろうか|3|N|0|speaker_only|any|Present; hedge|n2_to_kangaerareru,n4_darou|Softened assertion of opinion: ~ではないだろうか; polite speculation.|もう少し待った方がいい＿＿＿。|のではないだろうか|I wonder whether it wouldn't be better to wait a little longer.|に違いない asserts strongly; fails in a softened opinion.
n2_shikamo|しかも|しかも|N2|addition|conjunction|moreover; and what's more|plain-form|なし|3|N|0|any|any|Sentence-initial|n2_sonoue,n2_omakeni|Adds a stronger point: often same direction; both positive or both negative.|この店は安い。＿＿＿、おいしい。|しかも|This shop is cheap. Moreover, it's tasty.|それなのに reverses expectation; fails because it continues in same direction.
n2_sonoue|その上|そのうえ|N2|addition|conjunction|besides; on top of that|plain-form|なし|3|N|0|any|any|Sentence-initial|n2_shikamo,n2_omakeni|Adds further information; neutral and polite.|彼は頭がいい。＿＿＿、性格もいい。|その上|He's smart. On top of that, he has a good personality.|ところが reverses direction; fails because second sentence adds a similar quality.
n2_omakeni|おまけに|おまけに|N2|addition|conjunction|on top of that; to make matters worse|plain-form|なし|2|N|-|any|any|Sentence-initial; typically bad|n2_shikamo,n2_sonoue|Adds another point, usually another bad one: 雨で、おまけに風も強い.|雨が降ってきた。＿＿＿、風も強くなった。|おまけに|It started to rain. On top of that, the wind got stronger.|しかも is neutral; おまけに carries a hint of unfortunate stacking.
n2_sorenanoni|それなのに|それなのに|N2|contrast|conjunction|and yet; despite that|plain-form|なし|2|N|-|emotion_eval|any|Sentence-initial; speaker complaint|n2_tokoroga,n2_shikamo|Result contrary to expectation, with a feeling of dissatisfaction.|毎日練習した。＿＿＿、試合に負けた。|それなのに|I practiced every day. And yet I lost the match.|ところが describes surprising fact with no feeling; fails because dissatisfaction is expected.
n2_tokoroga|ところが|ところが|N2|contrast|conjunction|however; but then|plain-form|なし|3|N|0|surprise,fact_past|any|Past; unexpected result|n2_sorenanoni|Contrary to expectation after a premise; narrative past events.|晴れると思っていた。＿＿＿、午後から雨が降り出した。|ところが|I thought it would be sunny. But in the afternoon it started raining.|それなのに expresses dissatisfaction; fails because narration of surprise is neutral.
n2_shitagatte|したがって|したがって|N2|result|conjunction|therefore; consequently|plain-form|なし|4|N|0|any|any|Written; logical consequence|n2_sonoue|Logical conclusion from a stated premise; written style.|この商品は需要が高い。＿＿＿、価格も上がっている。|したがって|Demand for this product is high. Therefore, prices are rising.|ところが reverses direction; fails because the logical result follows.
n2_tadashi|ただし|ただし|N2|other|conjunction|however; provided that|plain-form|なし|4|N|0|any|any|Adds exception|n2_mottomo,n2_nao|Adds a condition or exception to the preceding statement: 規則文.|入場無料。＿＿＿、飲食は別料金です。|ただし|Admission is free. However, food and drink cost extra.|もっとも softens the previous claim; ただし adds a formal exception.
n2_mottomo|もっとも|もっとも|N2|other|conjunction|though; mind you|plain-form|なし|3|N|0|any|any|Adds a qualification|n2_tadashi|Partially retracts previous statement: 'but of course' qualification.|この映画はおすすめです。＿＿＿、好みは分かれるかもしれません。|もっとも|I recommend this movie. Though tastes may differ.|ただし adds a rule-like exception; もっとも qualifies opinion.
n2_nao|なお|なお|N2|addition|conjunction|furthermore; still|plain-form|なし|4|N|0|any|any|Adds notice|n2_tadashi,n2_shikamo|Adds supplementary information at end of announcements; or 'still' with adjective.|会議は午後二時からです。＿＿＿、資料は当日配布します。|なお|The meeting starts at 2 p.m. Also, materials will be distributed that day.|ただし adds a condition; なお adds extra information.
n2_sunawachi|すなわち|すなわち,つまり|N2|other|conjunction|that is; namely|plain-form|なし|5|N|0|any|any|Definition|なし|Restates in other words: 日本の首都、すなわち東京; stiff.|日本の首都、＿＿＿東京は人口が多い。|すなわち|The capital of Japan, namely Tokyo, has a large population.|つまり is conversational; すなわち is written.
n2_o_ni_naru|お〜になる／ご〜になる|ご〜になる|N2|keigo|sonkeigo|honorific|V-masu-stem,N|お,に,なる|3|N|+|any,third_person_only|any|Raising other's action|n2_o_suru,n2_sasete_itadaku|Honorific for the other's action; not for own; ご with kango.|社長はもう＿＿＿帰り＿＿＿ました。|お…になり|The president has already returned.|お〜する humbles own action; fails because the subject is the president.
n2_o_suru|お〜する／お〜いたす|ご〜する,お〜いたす|N2|keigo|kenjougo|humble|V-masu-stem|お,する|3|N|+|any,speaker_only|any|Lowering own action toward the other|n2_o_ni_naru,n2_sasete_itadaku|Humble for speaker's own actions that affect the listener.|荷物は私が＿＿＿持ち＿＿＿ます。|お…し|I will carry your luggage.|お〜になる raises the other; fails because the speaker is the actor.
n2_sasete_itadaku|〜(さ)せていただく|させていただきます|N2|keigo|kenjougo|humble-permission|V-causative|て,いただく|3|N|+|will_ok,speaker_only|any|Speaker asks or reports permission|n2_o_suru|Humble: I will do X with your permission; speaker only; overuse is criticized.|本日はこれで失礼＿＿＿ます。|させていただき|I'd like to take my leave now.|お〜する can't express permission; fails because permission feeling is expressed.
n2_shidai_ni|次第に|次第に|N2|tendency-change|gradual|gradually; little by little|plain-form|に|3|N|0|any|any|Adverb; gradual change|n3_nitsurete,n2_tsutsu_aru|Adverb meaning gradual change over time; goes with change verbs.|雨は＿＿＿強くなってきた。|次第に|The rain gradually became stronger.|次第 with V-masu means as soon as; fails because gradual change is described.
n2_tokorode|ところで|ところで|N2|other|topic-change|by the way|plain-form|なし|2|N|0|any|any|Sentence-initial topic shift|n2_tokoroga|Changes the subject; not a reverse of expectation like ところが.|今日は楽しかったね。＿＿＿、明日の予定は?|ところで|Today was fun. By the way, what's the plan for tomorrow?|ところが signals an unexpected reversal; fails because it's just a topic change.
n2_no_mo_mottomo|〜のももっともだ|のももっともだ|N2|standpoint-evaluation|understandable|it's only natural that|plain-form|の,も,もっとも,だ|3|N|0|emotion_eval|any|Present; speaker's judgment|n2_te_touzen,n3_wake_da|Acknowledges as reasonable: 怒るのももっともだ.|あんなことを言われたら、怒る＿＿＿だ。|のももっとも|If someone said that, it's only natural to be angry.|わけだ explains a result by logic; fails because the speaker approves the reaction.
n2_te_touzen|〜て当然だ／〜のも当然だ|のも当然だ|N2|standpoint-evaluation|natural|only natural|V-te,plain-form|て,当然|3|N|0|emotion_eval|any|Present; judgment|n2_no_mo_mottomo|Judges something to be natural or deserved: 叱られて当然だ.|あんなに練習したのだから、勝って＿＿＿だ。|当然|After such practice, it's only natural that they won.|はずだ is expectation based on reason; fails because deservedness is expressed.
n2_ni_ataisuru|〜に値する|にあたいする|N2|standpoint-evaluation|worthy|is worth; deserves|N,V-dict|に,値する|4|N|+|emotion_eval|any|Present; praise|n2_dake_atte,n2_mono_ga_aru|Worth doing or receiving: 尊敬に値する, 読むに値する.|彼の功績は高く評価される＿＿＿。|に値する|His achievements deserve high evaluation.|だけある is praise from expectation; fails because worthiness is stated.
n2_dake_mashi|〜だけましだ|だけまし|N2|standpoint-evaluation|could-be-worse|at least; better than nothing|plain-form(na-adj/N+な)|だけ,まし|2|N|+|emotion_eval|any|Present; relief|n2_ni_koshita_koto_wa_nai,n2_dake_ni|Though bad, it could have been worse; relief.|車は壊れたが、けがをしなかった＿＿＿だ。|だけまし|The car broke, but not getting hurt is better than nothing.|だけに expresses expected consequence; fails because relief is expressed.
n2_to_itta|〜といった|といった|N2|example-listing|example|such as; like|N|と,いった|3|N|0|any|any|Noun lists then noun|n2_wo_hajime,n4_nado|Introduces examples before a general noun: 犬や猫といったペット.|犬や猫＿＿＿ペットを飼う人が増えた。|といった|More people keep pets such as dogs and cats.|をはじめ lists then ends with と; といった modifies directly.
n2_nashi_ni|〜なしに(は)|なしには,ことなしに|N2|condition|without|without|N,V-dict|なし,に|4|N|-|neg_result|any|Main clause often negative|n2_nuki_de,n2_nai_koto_ni_wa|Without X, Y can't be done: 努力なしには成功しない.|彼女の協力＿＿＿には、このプロジェクトは完成しなかった。|なし|Without her cooperation, this project would not have been completed.|抜きで is informal and for removal; なしには is a strong dependency.
```

### S2 CONFUSABLE_GROUPS
```
group_id|pattern_ids|dimension_that_differs|rule|test_sentence_jp|answer_id|why_others_fail
g01a|n3_uchi_ni,n4_aida_ni,n3_saichuu_ni|meaning|うちに=act before change; 間に=plain duration; 最中に=in the middle of ongoing action with interruption.|温かい＿＿＿、どうぞ召し上がってください。|n3_uchi_ni|n4_aida_ni:no change-of-state urgency and cannot take adjective plain; n3_saichuu_ni:needs ongoing action or noun の
g01b|n3_uchi_ni,n4_aida_ni,n3_saichuu_ni|meaning|最中に requires a verb-te-iru or noun の; the next event is an interruption.|電話で話している＿＿＿に、突然電気が消えた。|n3_saichuu_ni|n3_uchi_ni:no interruption sense; n4_aida_ni:interruption event is not expressed by 間に
g02a|n2_totan,n2_shidai_1,n2_katoomou,n2_yaina_ya|connection|次第 takes V-masu and allows will; とたん takes V-ta; や否や takes V-dict; かと思うと takes plain form.|大阪に到着し＿＿＿、ご連絡いたします。|n2_shidai_1|n2_totan:needs V-ta and unexpected event; n2_yaina_ya:needs V-dict and past fact; n2_katoomou:describes observed change
g02b|n2_totan,n2_shidai_1,n2_katoomou,n2_yaina_ya|main_clause|とたん main clause is a past fact and unintended; no request or will.|私が席を立った＿＿＿、赤ちゃんが泣き出した。|n2_totan|n2_shidai_1:needs V-masu and allows will; n2_yaina_ya:needs V-dict; n2_katoomou:needs か思う plain form
g03a|n3_okagede,n3_seide,n2_bakari_ni,n2_dake_ni|polarity|おかげで=good result; せいで=bad result blamed; ばかりに=regret single cause; だけに=natural consequence of expectation.|先生が丁寧に教えてくださった＿＿＿、試験に合格できました。|n3_okagede|n3_seide:bad outcome only; n2_bakari_ni:bad outcome only; n2_dake_ni:expected consequence not gratitude
g03b|n3_okagede,n3_seide,n2_bakari_ni,n2_dake_ni|polarity|ばかりに expresses regret at a single decisive cause leading to a bad result.|軽い気持ちで嘘をついた＿＿＿、友達を失ってしまった。|n2_bakari_ni|n3_okagede:positive only; n3_seide:blames but lacks regret on one cause here; n2_dake_ni:no expectation
g04a|n3_wake_da,n4_hazu,n3_ni_chigai_nai,n3_ni_kimatte_iru|meaning|わけだ=conclusion that explains fact; はずだ=expectation by reason; にちがいない=strong speculation; に決まっている=emphatic certainty.|三年間も日本に住んでいたのか。道理で日本語が上手な＿＿＿。|n3_wake_da|n4_hazu:expectation not explanation of known fact; n3_ni_chigai_nai:conjecture not confirmation; n3_ni_kimatte_iru:too emphatic
g04b|n3_wake_da,n4_hazu,n3_ni_chigai_nai,n3_ni_kimatte_iru|formality|に決まっている is spoken assertive; にちがいない is neutral conjecture based on evidence.|足跡がある。犯人はここを通った＿＿＿。|n3_ni_chigai_nai|n3_wake_da:conclusion from reasoning not evidence; n4_hazu:expectation not inference from traces; n3_ni_kimatte_iru:spoken tone mismatches
g05a|n2_mono_no,n2_nagara_mo,n2_ni_mo_kakawarazu,n3_kuse_ni|connection|ながらも attaches to V-masu stem, adjective, noun; ものの to plain form; くせに criticism; にもかかわらず formal.|彼は子供＿＿＿も、立派な考えを持っている。|n2_nagara_mo|n2_mono_no:needs である／plain predicate before ものの; n2_ni_mo_kakawarazu:needs にも after noun and is formal; n3_kuse_ni:contemptuous tone
g05b|n2_mono_no,n2_nagara_mo,n2_ni_mo_kakawarazu,n3_kuse_ni|polarity|くせに is critical of another person; not for neutral facts about oneself.|自分でやらない＿＿＿、人にばかり文句を言う。|n3_kuse_ni|n2_mono_no:neutral not critical; n2_nagara_mo:same subject contrast without blame; n2_ni_mo_kakawarazu:formal not accusatory
g06a|n3_nitsuite,n3_nikanshite,n3_nitaishite,n2_wo_megutte|meaning|について=topic; に関して=formal topic; に対して=target of action/attitude; をめぐって=dispute around an issue.|新しい法案＿＿＿、国会で激しい議論が続いている。|n2_wo_megutte|n3_nitsuite:neutral topic lacks dispute sense; n3_nikanshite:neutral formal; n3_nitaishite:requires a target of attitude
g06b|n3_nitsuite,n3_nikanshite,n3_nitaishite,n2_wo_megutte|meaning|に対して marks the target of a behavior or attitude toward a person.|お客様＿＿＿は、いつも丁寧に接するようにしている。|n3_nitaishite|n3_nitsuite:topic not target; n3_nikanshite:topic not target; n2_wo_megutte:implies dispute
g07a|n3_nitotte,n3_toshite,n2_ni_shitemireba|meaning|にとって=standpoint of evaluation; として=role or capacity; にしてみれば=imagining a person's feelings.|この辞書は私＿＿＿、一番大切な宝物です。|n3_nitotte|n3_toshite:expresses role not viewpoint; n2_ni_shitemireba:imagines others feelings and sounds odd with 私
g07b|n3_nitotte,n3_toshite,n2_ni_shitemireba|meaning|として marks the capacity in which someone acts.|彼は留学生＿＿＿日本に来て、現在は教師をしている。|n3_toshite|n3_nitotte:viewpoint not role; n2_ni_shitemireba:feeling imagination not role
g08a|n2_kanenai,n2_osore_ga_aru,n3_gachi,n3_gimi|connection|かねない takes V-masu stem; おそれがある takes V-dict/N; がち takes V-masu or noun; 気味 takes V-masu or noun and slight sign.|この調子で働くと、体を壊し＿＿＿。|n2_kanenai|n2_osore_ga_aru:needs V-dict; n3_gachi:habit not specific risk; n3_gimi:slight sign not risk
g08b|n2_kanenai,n2_osore_ga_aru,n3_gachi,n3_gimi|meaning|気味 describes a slight symptom now; がち describes frequent tendency.|昨日から風邪＿＿＿で、頭が少し痛い。|n3_gimi|n2_kanenai:risk of action not symptom; n2_osore_ga_aru:warning not symptom; n3_gachi:recurrent tendency not a slight present sign
g09a|n2_zaru_wo_enai,n2_nai_wake_ni_wa_ikanai,n2_hoka_nai,n3_shika_nai|connection|ざるを得ない takes V-nai stem ず; ないわけにはいかない takes V-nai; ほかない takes V-dict; しかない takes V-dict.|上司の命令なので、転勤＿＿＿。|n2_zaru_wo_enai|n2_nai_wake_ni_wa_ikanai:needs ない form; n2_hoka_nai:needs dictionary form; n3_shika_nai:needs dictionary form
g09b|n2_zaru_wo_enai,n2_nai_wake_ni_wa_ikanai,n2_hoka_nai,n3_shika_nai|connection|する→しないわけにはいかない; する→せざるを得ない; する→するしかない. Match connection.|大事な会議なので、出席し＿＿＿。|n2_nai_wake_ni_wa_ikanai|n2_zaru_wo_enai:needs 出席せざる; n2_hoka_nai:needs 出席するより; n3_shika_nai:needs 出席する
g10a|n3_wake_ni_wa_ikanai,n3_wake_ga_nai,n3_wake_dewa_nai|meaning|わけにはいかない=cannot due to circumstances; わけがない=impossible; わけではない=partial denial.|彼が嘘をつく＿＿＿。いつも正直な人だから。|n3_wake_ga_nai|n3_wake_ni_wa_ikanai:means can't do not impossible; n3_wake_dewa_nai:denies partly
g10b|n3_wake_ni_wa_ikanai,n3_wake_ga_nai,n3_wake_dewa_nai|meaning|わけではない denies an assumed inference.|お金がない＿＿＿が、無駄遣いはしたくない。|n3_wake_dewa_nai|n3_wake_ni_wa_ikanai:circumstantial inability; n3_wake_ga_nai:absolute impossibility
g11a|n3_nitsurete,n2_ni_tomonatte,n3_nishitagatte,n3_totomoni|meaning|につれて=gradual proportional change; に伴って=formal large-scale change; にしたがって=progress or following; とともに=simultaneous.|年を取る＿＿＿、体力が落ちてきた。|n3_nitsurete|n2_ni_tomonatte:formal and large-scale; n3_totomoni:simultaneity; n3_nishitagatte:rule following nuance
g11b|n3_nitsurete,n2_ni_tomonatte,n3_nishitagatte,n3_totomoni|formality|に伴って links large-scale social changes with a noun.|都市の発展＿＿＿、交通渋滞が問題になっている。|n2_ni_tomonatte|n3_nitsurete:needs verb-like gradual change; n3_nishitagatte:rule or progress; n3_totomoni:simultaneous not causal
g12a|n2_ni_oujite,n2_ni_motozuite,n2_ni_sotte,n2_wo_moto_ni|meaning|に応じて=in proportion to; に基づいて=grounded on; に沿って=along; をもとに=material for creation.|収入＿＿＿、納める税金が決まる。|n2_ni_oujite|n2_ni_motozuite:ground not proportion; n2_ni_sotte:along not proportion; n2_wo_moto_ni:material not proportion
g12b|n2_ni_oujite,n2_ni_motozuite,n2_ni_sotte,n2_wo_moto_ni|meaning|をもとに=use an existing work or data to create something new.|実際にあった事件＿＿＿、小説が書かれた。|n2_wo_moto_ni|n2_ni_motozuite:law-grounded not creative; n2_ni_sotte:along not material; n2_ni_oujite:proportional
g13a|n2_ni_hanshite,n2_hanmen,n3_nitaishite,n3_ippoude|meaning|に反して=contrary to expectation noun; 反面=two sides of same subject; に対して=contrast; 一方で=parallel or contrast of different subjects.|予想＿＿＿、今年の売り上げは大きく伸びた。|n2_ni_hanshite|n2_hanmen:needs clause; n3_nitaishite:needs target/contrast; n3_ippoude:needs clause
g13b|n2_ni_hanshite,n2_hanmen,n3_nitaishite,n3_ippoude|subject|反面 keeps the same subject with positive and negative aspects.|この仕事は給料が高い＿＿＿、残業が多い。|n2_hanmen|n2_ni_hanshite:noun expectation needed; n3_nitaishite:needs a noun; n3_ippoude:also possible but changes focus
g14a|n2_sai_ni,n2_ni_saishite,n2_ni_atatte,n2_ni_sakidatte|meaning|に先立って=before an event; に際して=at the moment of event; にあたって=when beginning something important; 際=general when.|新製品の発売＿＿＿、記者会見が開かれた。|n2_ni_sakidatte|n2_sai_ni:needs の and general; n2_ni_saishite:at the moment not before; n2_ni_atatte:starting resolve
g14b|n2_sai_ni,n2_ni_saishite,n2_ni_atatte,n2_ni_sakidatte|formality|際 is a general 'when' and is the only one natural with a routine occasion.|ご利用の＿＿＿は、必ず受付にお申し出ください。|n2_sai_ni|n2_ni_saishite:needs special one-off occasion; n2_ni_atatte:needs important start; n2_ni_sakidatte:means before
g15a|n2_sue_ni,n2_ageku,n4_te_kara,n2_tokoro_ta|polarity|あげく=bad final result; 末に=positive or negative; たところ=discovery result; てから=simple order.|三時間の話し合いの＿＿＿、ようやく合意に達した。|n2_sue_ni|n2_ageku:bad result only; n4_te_kara:simple sequence; n2_tokoro_ta:discovery not long process
g15b|n2_sue_ni,n2_ageku,n4_te_kara,n2_tokoro_ta|polarity|あげく expresses a negative final outcome after much trouble.|さんざん迷った＿＿＿、結局何も買わずに帰ってきた。|n2_ageku|n2_sue_ni:fine but less negative nuance; n4_te_kara:no outcome; n2_tokoro_ta:discovery
g16a|n2_dokoro_ka,n2_bakari_ka,n3_dake_dewa_naku,n2_wa_mochiron|meaning|どころか denies the premise; ばかりか adds more; はもちろん marks an obvious case first.|あの店は安い＿＿＿、高くて誰も行かない。|n2_dokoro_ka|n2_bakari_ka:addition not negation; n3_dake_dewa_naku:addition; n2_wa_mochiron:addition
g16b|n2_dokoro_ka,n2_bakari_ka,n3_dake_dewa_naku,n2_wa_mochiron|connection|はもちろん follows a noun directly.|彼は英語＿＿＿、フランス語も話せる。|n2_wa_mochiron|n2_dokoro_ka:negates; n2_bakari_ka:needs plain form; n3_dake_dewa_naku:needs だけ
g17a|n2_wa_tomokaku,n2_wa_sate_oki,n2_wo_nozoite,n2_nuki_de|meaning|はともかく=comparing importance; はさておき=set aside topic; を除いて=excluding; 抜きで=without.|見た目＿＿＿、味は最高だ。|n2_wa_tomokaku|n2_wa_sate_oki:topic shift; n2_wo_nozoite:excluding items; n2_nuki_de:without
g17b|n2_wa_tomokaku,n2_wa_sate_oki,n2_wo_nozoite,n2_nuki_de|meaning|を除いて marks the one exception from a set.|田中さん＿＿＿、全員が賛成した。|n2_wo_nozoite|n2_wa_tomokaku:compares importance; n2_wa_sate_oki:topic shift; n2_nuki_de:needs で after 抜き
g18a|n2_ni_kagitte,n2_ni_kagiri,n2_ni_kagirazu,n3_ni_kagiru|meaning|に限って=bad luck or trust; に限り=restricted offer; に限らず=not only; に限る=best.|傘を持っていない日＿＿＿、雨が降る。|n2_ni_kagitte|n2_ni_kagiri:notice style; n2_ni_kagirazu:not only; n3_ni_kagiru:best option
g18b|n2_ni_kagitte,n2_ni_kagiri,n2_ni_kagirazu,n3_ni_kagiru|meaning|に限る=nothing beats X; the speaker's favorite.|暑い日は冷たいビール＿＿＿。|n3_ni_kagiru|n2_ni_kagitte:unlucky; n2_ni_kagiri:restricted offer; n2_ni_kagirazu:not only
g19a|n2_ni_kakawarazu,n2_wo_towazu,n2_ni_mo_kakawarazu|meaning|にかかわらず=regardless; にもかかわらず=in spite of fact; を問わず=regardless of category.|天候＿＿＿、試合は予定通り行われる。|n2_ni_kakawarazu|n2_wo_towazu:needs category noun; n2_ni_mo_kakawarazu:contrast fact; 天候 as a range fits にかかわらず
g19b|n2_ni_kakawarazu,n2_wo_towazu,n2_ni_mo_kakawarazu|meaning|にもかかわらず contrasts a fact with an unexpected result.|大雨＿＿＿、試合が行われた。|n2_ni_mo_kakawarazu|n2_ni_kakawarazu:regardless range; n2_wo_towazu:category regardless
g20a|n2_mono_dakara,n4_node,n4_kara|main_clause|ものだから is an excuse and can't be followed by request or volition.|寒い＿＿＿、窓を閉めてください。|n4_kara|n2_mono_dakara:cannot be followed by a request; n4_node:cannot be followed by a request
g20b|n2_mono_dakara,n4_node,n4_kara|main_clause|ものだから expresses an apologetic excuse for an unintended result; ので is neutral; から is subjective and blunt.|すみません、道が混んでいた＿＿＿、遅れてしまいました。|n2_mono_dakara|n4_node:neutral reason without apologetic excuse tone; n4_kara:subjective reason and sounds blunt as an excuse
g21a|n2_ijou_wa,n2_kara_koso,n2_dake_ni|meaning|以上は／からには=logical consequence with duty; からこそ=emphasized true reason.|引き受けた＿＿＿、最後まで責任を持つべきだ。|n2_ijou_wa|n2_kara_koso:emphasizes reason and has no duty meaning; n2_dake_ni:expectation-based consequence not obligation
g21b|n2_ijou_wa,n2_kara_koso,n2_dake_ni|meaning|からこそ emphasizes the true reason, often positive.|信頼している＿＿＿、厳しいことを言うのです。|n2_kara_koso|n2_ijou_wa:expresses duty not emphasis of reason; n2_dake_ni:expected consequence
g22a|n2_kara_shite,n2_kara_suru_to,n2_kara_miru_to,n2_tokoro_wo_miru_to|meaning|からして=even from the first example; からすると=judging from basis; から見ると=from viewpoint; ところを見ると=inference from observed fact.|空が暗い。この様子＿＿＿、雨が降りそうだ。|n2_kara_suru_to|n2_kara_shite:example style; n2_kara_miru_to:viewpoint; n2_tokoro_wo_miru_to:needs clause
g22b|n2_kara_shite,n2_kara_suru_to,n2_kara_miru_to,n2_tokoro_wo_miru_to|meaning|からして picks a typical first example for a negative evaluation.|この店は、挨拶＿＿＿なっていない。|n2_kara_shite|n2_kara_suru_to:judgement not example; n2_kara_miru_to:viewpoint; n2_tokoro_wo_miru_to:needs clause
g23a|n2_te_naranai,n3_te_shikata_ga_nai,n3_te_tamaranai,n2_zu_ni_wa_irarenai|meaning|てならない/てしかたがない/てたまらない=uncontrollable feeling; ずにはいられない=irresistible action.|悲しい映画を見て、泣か＿＿＿。|n2_zu_ni_wa_irarenai|n2_te_naranai:needs て form; n3_te_shikata_ga_nai:needs て form; n3_te_tamaranai:needs て form
g23b|n2_te_naranai,n3_te_shikata_ga_nai,n3_te_tamaranai,n2_zu_ni_wa_irarenai|connection|でならない is formal and fits written expressions of regret; しかたがない and たまらない are spoken.|このような結果になり、残念＿＿＿。|n2_te_naranai|n3_te_shikata_ga_nai:spoken register; n3_te_tamaranai:spoken and physical sensation; n2_zu_ni_wa_irarenai:action impulse needs V-nai stem
g24a|n2_gatai,n2_you_ga_nai,n3_zurai,n2_kaneru|meaning|がたい=mentally hard; ようがない=no means; づらい=uncomfortable; かねる=polite refusal.|彼が犯人だとは信じ＿＿＿。|n2_gatai|n2_you_ga_nai:no means; n3_zurai:physical discomfort; n2_kaneru:refusal
g24b|n2_gatai,n2_you_ga_nai,n3_zurai,n2_kaneru|meaning|ようがない=there is no way due to lack of means.|住所がわからないので、手紙を送り＿＿＿。|n2_you_ga_nai|n2_gatai:mental; n3_zurai:discomfort; n2_kaneru:politeness refusal
g25a|n2_ni_suginai,n2_ni_hoka_naranai,n3_ni_chigai_nai|meaning|にすぎない=merely; にほかならない=nothing but; にちがいない=must be.|それは単なる噂＿＿＿。|n2_ni_suginai|n2_ni_hoka_naranai:emphasizes truth; n3_ni_chigai_nai:conjecture
g25b|n2_ni_suginai,n2_ni_hoka_naranai,n3_ni_chigai_nai|meaning|にほかならない identifies the true reason or identity.|この成功は、彼の努力の結果＿＿＿。|n2_ni_hoka_naranai|n2_ni_suginai:belittles; n3_ni_chigai_nai:conjecture
g26a|n2_nai_kagiri,n2_nai_koto_ni_wa,n2_te_kara_denai_to,n2_nashi_ni|meaning|ないかぎり=unless; ないことには=unless you do first; てからでないと=only after; なしには=without.|本人が来ない＿＿＿、手続きはできません。|n2_nai_kagiri|n2_nai_koto_ni_wa:also; n2_te_kara_denai_to:needs te; n2_nashi_ni:needs noun
g26b|n2_nai_kagiri,n2_nai_koto_ni_wa,n2_te_kara_denai_to,n2_nashi_ni|connection|てからでないと takes V-te and requires a prior step.|実際に見て＿＿＿、買うかどうか決められない。|n2_te_kara_denai_to|n2_nai_kagiri:needs ない; n2_nai_koto_ni_wa:needs ない; n2_nashi_ni:needs noun
g27a|n2_tatte_tokoro,n2_ni_shiro,n3_toshite_mo,n4_temo|main_clause|たところで=futility, main clause negative; にしろ=admit and judge; としても=hypothetical; ても=general.|今から走った＿＿＿、間に合わないだろう。|n2_tatte_tokoro|n2_ni_shiro:no futility; n3_toshite_mo:hypothetical; n4_temo:needs ても
g27b|n2_tatte_tokoro,n2_ni_shiro,n3_toshite_mo,n4_temo|main_clause|にしろ admits a premise and then states judgment.|いくら忙しい＿＿＿、連絡くらいはすべきだ。|n2_ni_shiro|n2_tatte_tokoro:futility; n3_toshite_mo:hypothetical; n4_temo:needs te form
g28a|n2_to_wa_ie,n2_to_itte_mo,n3_karatoitte,n2_mono_no|formality|とはいえ=formal; といっても=spoken downplay; からといって=not necessarily; ものの=neutral.|日本語が話せる＿＿＿、挨拶ができる程度です。|n2_to_itte_mo|n2_to_wa_ie:formal and rarely downplays own ability; n3_karatoitte:needs reason before; n2_mono_no:needs plain verb ending and no downplay
g28b|n2_to_wa_ie,n2_to_itte_mo,n3_karatoitte,n2_mono_no|main_clause|からといって is followed by a negative or とは限らない.|お金持ちだ＿＿＿、幸せだとは限らない。|n3_karatoitte|n2_to_wa_ie:also; n2_to_itte_mo:downplay; n2_mono_no:concession
g29a|n2_te_koso,n3_te_hajimete,n2_kara_koso|meaning|てこそ=only by doing; てはじめて=only after; からこそ=precisely because.|親になっ＿＿＿、親の苦労がわかった。|n3_te_hajimete|n2_te_koso:general truth; n2_kara_koso:reason emphasis
g29b|n2_te_koso,n3_te_hajimete,n2_kara_koso|meaning|てこそ states a general truth that value appears only by doing.|努力し＿＿＿、夢は叶う。|n2_te_koso|n3_te_hajimete:realization; n2_kara_koso:needs plain form
g30a|n3_sae,n3_sae_ba,n3_koso|meaning|さえ=even; さえ〜ば=if only; こそ=precisely.|忙しくて、食事をする時間＿＿＿ない。|n3_sae|n3_sae_ba:needs ば; n3_koso:emphasis
g30b|n3_sae,n3_sae_ba,n3_koso|connection|さえ〜ば: only one condition is needed.|時間＿＿＿あれ＿＿＿、旅行に行きたい。|n3_sae_ba|n3_sae:needs negative; n3_koso:emphasis
g31a|n3_mama,n2_ppanashi,n3_kake|meaning|まま=unchanged; っぱなし=negligence; かけ=interrupted.|彼は昔の＿＿＿で、ちっとも変わっていない。|n3_mama|n2_ppanashi:needs V-masu stem not の; n3_kake:needs V-masu stem
g31b|n3_mama,n2_ppanashi,n3_kake|meaning|かけの=half-done.|机の上に読み＿＿＿の本がある。|n3_kake|n3_mama:state unchanged; n2_ppanashi:negligence
g32a|n3_zu_ni,n2_koto_naku,n2_zu_ni_sumu,n4_naide|meaning|ことなく=written without; ずに済む=avoid unpleasant; ないで=casual.|傘を持っていたので、濡れ＿＿＿済んだ。|n2_zu_ni_sumu|n3_zu_ni:needs 済む; n2_koto_naku:continuity; n4_naide:needs 済む
g32b|n3_zu_ni,n2_koto_naku,n2_zu_ni_sumu,n4_naide|formality|ことなく is formal and goes with continuing actions.|彼は休む＿＿＿、働き続けた。|n2_koto_naku|n3_zu_ni:less formal; n2_zu_ni_sumu:relief; n4_naide:casual
g33a|n3_niyotte,n2_shidai_2,n2_ni_oujite|meaning|次第=entirely depends; によって=varies; に応じて=proportional.|成功するかどうかは、努力＿＿＿だ。|n2_shidai_2|n3_niyotte:varies; n2_ni_oujite:proportional
g33b|n3_niyotte,n2_shidai_2,n2_ni_oujite|meaning|によって: different results for different cases.|国＿＿＿、習慣が違う。|n3_niyotte|n2_shidai_2:total dependence; n2_ni_oujite:adjustment
g34a|n2_o_tooshite,n2_ni_wataru,n2_ni_oite,n2_ni_kakete_wa|meaning|を通じて=through/throughout; にわたって=range; において=place/field; にかけては=skill.|来月、京都＿＿＿国際会議が開催される。|n2_ni_oite|n2_o_tooshite:medium; n2_ni_wataru:range; n2_ni_kakete_wa:skill
g34b|n2_o_tooshite,n2_ni_wataru,n2_ni_oite,n2_ni_kakete_wa|meaning|にかけては praises a skill field.|料理＿＿＿、彼女に勝てる人はいない。|n2_ni_kakete_wa|n2_o_tooshite:medium; n2_ni_wataru:range; n2_ni_oite:place
g35a|n2_wo_kikkake_ni,n2_wo_keiki_ni,n2_te_irai|formality|をきっかけに=any trigger; を契機に=formal turning point; て以来=continuing since.|友達の一言＿＿＿、日本語の勉強を始めた。|n2_wo_kikkake_ni|n2_wo_keiki_ni:too formal for trivial; n2_te_irai:needs te
g35b|n2_wo_kikkake_ni,n2_wo_keiki_ni,n2_te_irai|connection|て以来 attaches to V-te and continues to present.|日本に来＿＿＿、一度も国に帰っていない。|n2_te_irai|n2_wo_kikkake_ni:needs noun; n2_wo_keiki_ni:needs noun
g36a|n3_wari_ni,n3_nishite_wa,n2_ni_mo_kakawarazu|meaning|わりに=relative to; にしては=unexpected for; にもかかわらず=formal despite.|この店は値段の＿＿＿おいしい。|n3_wari_ni|n3_nishite_wa:also; n2_ni_mo_kakawarazu:formal
g36b|n3_wari_ni,n3_nishite_wa,n2_ni_mo_kakawarazu|connection|にしては compares with typical standard of a person.|彼は初心者＿＿＿、とても上手だ。|n3_nishite_wa|n3_wari_ni:needs の; n2_ni_mo_kakawarazu:contrast
g37a|n3_nai_uchi_ni,n4_mae_ni,n2_te_kara_denai_to|meaning|ないうちに=before change; 前に=before time; てからでないと=only after.|忘れない＿＿＿、メモしておこう。|n3_nai_uchi_ni|n4_mae_ni:needs dictionary; n2_te_kara_denai_to:wrong
g37b|n3_nai_uchi_ni,n4_mae_ni,n2_te_kara_denai_to|connection|前に takes V-dict.|寝る＿＿＿、歯を磨きます。|n4_mae_ni|n3_nai_uchi_ni:needs nai; n2_te_kara_denai_to:needs te
g38a|n3_tabi_ni,n3_goto_ni,n3_okini|meaning|たびに=every time; ごとに=every unit; おきに=every other.|この写真を見る＿＿＿、昔を思い出す。|n3_tabi_ni|n3_goto_ni:needs noun; n3_okini:needs number
g38b|n3_tabi_ni,n3_goto_ni,n3_okini|meaning|おきに: every other (skips).|この薬は二日＿＿＿に飲んでください。|n3_okini|n3_tabi_ni:wrong; n3_goto_ni:doesn't skip
g39a|n3_beki,n3_koto_da,n3_mono_da,n4_nakereba_naranai|meaning|べき=duty; ことだ=advice; ものだ=general truth; なければならない=necessity.|試験に合格したいなら、毎日勉強する＿＿＿。|n3_koto_da|n3_beki:principle; n3_mono_da:general; n4_nakereba_naranai:needs ない
g39b|n3_beki,n3_koto_da,n3_mono_da,n4_nakereba_naranai|meaning|ものだ=general truth/ought.|子供は親の言うことを聞く＿＿＿。|n3_mono_da|n3_beki:also; n3_koto_da:advice to a specific person; n4_nakereba_naranai:needs ない
g40a|n3_hodo,n3_kurai,n3_ba_hodo,n3_hodo_nai|connection|ほどない needs negative; ばほど needs repeated word.|練習すれ＿＿＿練習する＿＿＿上手になる。|n3_ba_hodo|n3_hodo:needs plain; n3_kurai:wrong; n3_hodo_nai:negative
g40b|n3_hodo,n3_kurai,n3_ba_hodo,n3_hodo_nai|connection|ほど〜ない compares negatively.|東京＿＿＿人は多く＿＿＿。|n3_hodo_nai|n3_hodo:affirmative; n3_kurai:wrong; n3_ba_hodo:structure
g41a|n3_rashii,n4_souda_2,n3_toiu_koto_da,n3_toka|formality|ということだ=formal hearsay; とか=vague; らしい=hearsay; そうだ=direct hearsay.|部長は今日お休みだ＿＿＿。|n3_toiu_koto_da|n3_rashii:inference; n4_souda_2:also; n3_toka:vague
g41b|n3_rashii,n4_souda_2,n3_toiu_koto_da,n3_toka|formality|とか is a vague casual hearsay.|山田さん、来月転勤する＿＿＿。|n3_toka|n3_rashii:also; n4_souda_2:direct; n3_toiu_koto_da:formal
g42a|n4_souda_1,n4_you_da,n3_rashii|meaning|そう=looks; よう=direct observation; らしい=reported.|雨が降り＿＿＿だ。|n4_souda_1|n4_you_da:needs plain; n3_rashii:needs plain
g42b|n4_souda_1,n4_you_da,n3_rashii|meaning|らしい=information from outside.|ニュースによると、明日は雪が降る＿＿＿。|n3_rashii|n4_souda_1:wrong; n4_you_da:direct experience
g43a|n3_ni_kimatte_iru,n2_mono_ka,n3_wake_ga_nai|formality|ものか=emotional denial; わけがない=logical; に決まっている=certain.|あんな奴に負ける＿＿＿。|n2_mono_ka|n3_ni_kimatte_iru:affirm; n3_wake_ga_nai:logical
g43b|n3_ni_kimatte_iru,n2_mono_ka,n3_wake_ga_nai|meaning|に決まっている=obviously.|あんなに練習したから、勝つ＿＿＿。|n3_ni_kimatte_iru|n2_mono_ka:denial; n3_wake_ga_nai:negation
g44a|n2_o_ni_naru,n2_o_suru,n2_sasete_itadaku,n4_te_itadaku|subject|お〜になる raises the other person's action; お〜する lowers the speaker's own action; させていただく asks permission to do; ていただく receives a favor.|先生はもう研究室へ＿＿＿戻り＿＿＿ました。|n2_o_ni_naru|n2_o_suru:humbles speaker not teacher; n2_sasete_itadaku:speaker action only; n4_te_itadaku:needs te form
g44b|n2_o_ni_naru,n2_o_suru,n2_sasete_itadaku,n4_te_itadaku|subject|お〜する is the humble form for the speaker's action toward the listener.|重そうですね。私がお荷物を＿＿＿持ち＿＿＿ましょう。|n2_o_suru|n2_o_ni_naru:raises the actor so wrong for speaker; n2_sasete_itadaku:needs permission nuance; n4_te_itadaku:needs te form
g45a|n2_ge,n3_ppoi,n3_rashii,n4_garu|connection|げ attaches to i-adj stem; っぽい to nouns and stems with negative nuance; らしい to typical noun; がる to third-person feeling.|少女は悲し＿＿＿な顔でうつむいていた。|n2_ge|n3_ppoi:negative nuance and noun; n3_rashii:needs plain; n4_garu:needs がって
g45b|n2_ge,n3_ppoi,n3_rashii,n4_garu|meaning|っぽい: has a quality, often undesirable such as childish.|彼はもう三十歳なのに、考え方が子供＿＿＿。|n3_ppoi|n2_ge:needs i-adj stem; n3_rashii:positive ideal; n4_garu:needs feeling adjective
g46a|n2_dake_atte,n2_dake_ni,n2_dake_mashi|polarity|だけあって=positive evaluation; だけに=natural consequence both ways; だけまし=could be worse.|さすが専門家＿＿＿、説明がとてもわかりやすい。|n2_dake_atte|n2_dake_ni:no さすが praise tone; n2_dake_mashi:relief not praise
g46b|n2_dake_atte,n2_dake_ni,n2_dake_mashi|polarity|だけまし expresses relief that it was not worse.|車は壊れたが、けがをしなかった＿＿＿だ。|n2_dake_mashi|n2_dake_atte:praise; n2_dake_ni:expectation
g47a|n2_te_wa_irarenai,n2_zu_ni_wa_irarenai,n2_dokoro_dewa_nai|meaning|てはいられない=can't remain idle; ずにはいられない=can't help doing; どころではない=no time for.|火事と聞いて、座って＿＿＿。|n2_te_wa_irarenai|n2_zu_ni_wa_irarenai:wrong form; n2_dokoro_dewa_nai:rejects activity
g47b|n2_te_wa_irarenai,n2_zu_ni_wa_irarenai,n2_dokoro_dewa_nai|connection|ずにはいられない takes V-nai stem.|おいしそうな匂いがして、食べ＿＿＿。|n2_zu_ni_wa_irarenai|n2_te_wa_irarenai:needs idle sense; n2_dokoro_dewa_nai:needs V-dict
g48a|n2_ue_ni,n2_ni_kuwaete,n2_bakari_ka,n3_dake_dewa_naku|connection|上に takes plain clause; に加えて noun; ばかりか plain clause with も; だけでなく plain with も.|大雪＿＿＿、強風で電車が止まった。|n2_ni_kuwaete|n2_ue_ni:needs clause; n2_bakari_ka:needs plain; n3_dake_dewa_naku:needs だけ
g48b|n2_ue_ni,n2_ni_kuwaete,n2_bakari_ka,n3_dake_dewa_naku|connection|上に is attached to a plain clause adding same direction.|このカレーは辛い＿＿＿、値段も高い。|n2_ue_ni|n2_ni_kuwaete:needs noun; n2_bakari_ka:needs stronger addition; n3_dake_dewa_naku:needs だけ
g49a|n2_nuku,n3_kiru,n3_au,n3_naosu|meaning|抜く=persevere; 切る=exhaust; 合う=mutual; 直す=redo.|最後まで頑張り＿＿＿、ついに優勝した。|n2_nuku|n3_kiru:exhaust; n3_au:mutual; n3_naosu:redo
g49b|n2_nuku,n3_kiru,n3_au,n3_naosu|meaning|直す=redo from scratch.|字を間違えたので、もう一度書き＿＿＿。|n3_naosu|n2_nuku:persevere; n3_kiru:exhaust; n3_au:mutual
g50a|n2_ue_de_1,n2_ue_de_2,n2_ue_ni|connection|上で after V-ta; 上で in V-dict; 上に plain clause.|資料をよく読んだ＿＿＿、決めてください。|n2_ue_de_1|n2_ue_de_2:dictionary form; n2_ue_ni:addition
g50b|n2_ue_de_1,n2_ue_de_2,n2_ue_ni|connection|上で follows V-dict for in the course of.|日本で生活する＿＿＿、日本語は欠かせない。|n2_ue_de_2|n2_ue_de_1:after ta; n2_ue_ni:addition
g51a|n2_nagara_mo,n2_tsutsu_mo,n4_nagara|connection|ながらも takes adjective and noun; つつも takes verb only; ながら is simultaneous action.|この部屋は狭い＿＿＿も、使いやすい。|n2_nagara_mo|n2_tsutsu_mo:verbs only; n4_nagara:simultaneous
g51b|n2_nagara_mo,n2_tsutsu_mo,n4_nagara|meaning|ながら simultaneous.|彼は音楽を聞き＿＿＿勉強している。|n4_nagara|n2_nagara_mo:contrast; n2_tsutsu_mo:contrast
g52a|n2_yara_yara,n5_tari_tari,n2_ni_shiro_ni_shiro|meaning|やら=burdensome; たり=list; にしろ=either.|宿題＿＿＿試験勉強＿＿＿で、毎日忙しい。|n2_yara_yara|n5_tari_tari:verb; n2_ni_shiro_ni_shiro:contrast
g52b|n2_yara_yara,n5_tari_tari,n2_ni_shiro_ni_shiro|connection|にしろ〜にしろ whichever.|賛成＿＿＿反対＿＿＿、意見を聞こう。|n2_ni_shiro_ni_shiro|n2_yara_yara:wrong; n5_tari_tari:wrong
g53a|n2_mono_nara,n2_kurai_nara,n4_nara,n4_tara_1|meaning|ものなら=if possible; くらいなら=rather than; なら=advice; たら=if.|あんな会社で働く＿＿＿、辞めたほうがましだ。|n2_kurai_nara|n2_mono_nara:hypothetical; n4_nara:no comparison; n4_tara_1:no comparison
g53b|n2_mono_nara,n2_kurai_nara,n4_nara,n4_tara_1|meaning|ものなら=if one could.|できる＿＿＿、もう一度やり直したい。|n2_mono_nara|n2_kurai_nara:comparison; n4_nara:wrong; n4_tara_1:real condition
g54a|n2_koto_ni_wa,n2_koto_ka,n2_koto_wa_ga|meaning|ことには=emotion first; ことか=exclamation; ことはが=concession.|驚いた＿＿＿、犯人は彼の友人だった。|n2_koto_ni_wa|n2_koto_ka:exclamation; n2_koto_wa_ga:repeat
g54b|n2_koto_ni_wa,n2_koto_ka,n2_koto_wa_ga|meaning|ことは〜が repeats a verb.|読んだ＿＿＿読んだ＿＿＿、内容は覚えていない。|n2_koto_wa_ga|n2_koto_ni_wa:emotion; n2_koto_ka:exclamation
g55a|n2_to_iu_mono_dewa_nai,n3_wake_dewa_nai,n3_towa_kagiranai|meaning|というものではない refutes opinion; わけではない denies inference; とは限らない not necessarily.|値段が高ければいい＿＿＿。|n2_to_iu_mono_dewa_nai|n3_wake_dewa_nai:inference; n3_towa_kagiranai:general
g55b|n2_to_iu_mono_dewa_nai,n3_wake_dewa_nai,n3_towa_kagiranai|meaning|とは限らない not always.|有名な店だからといって、おいしい＿＿＿。|n3_towa_kagiranai|n2_to_iu_mono_dewa_nai:refutes; n3_wake_dewa_nai:inference
g56a|n2_amari,n2_ageku,n3_seide|meaning|あまり=extreme emotion; あげく=after trouble; せいで=blame.|嬉しさの＿＿＿、涙が出てしまった。|n2_amari|n2_ageku:after trouble; n3_seide:blame
g56b|n2_amari,n2_ageku,n3_seide|meaning|あげく=after trouble.|さんざん迷った＿＿＿、結局やめた。|n2_ageku|n2_amari:emotion; n3_seide:blame
g57a|n2_koto_kara,n2_ni_tsuki_1,n4_node|formality|ことから=origin; につき=notice; ので=neutral.|桜が多い＿＿＿、この通りは桜通りと呼ばれる。|n2_koto_kara|n2_ni_tsuki_1:notice; n4_node:no basis
g57b|n2_koto_kara,n2_ni_tsuki_1,n4_node|formality|につき on signs.|本日は定休日＿＿＿、休業いたします。|n2_ni_tsuki_1|n2_koto_kara:basis; n4_node:casual
g58a|n2_ni_tsuki_2,n3_goto_ni,n3_nitsuite|meaning|につき=per unit.|入場券は一人＿＿＿一枚必要です。|n2_ni_tsuki_2|n3_goto_ni:interval; n3_nitsuite:topic
g58b|n2_ni_tsuki_2,n3_goto_ni,n3_nitsuite|meaning|ごとに=every interval.|このバスは十分＿＿＿来る。|n3_goto_ni|n2_ni_tsuki_2:per unit; n3_nitsuite:topic
g59a|n2_wo_chuushin_ni,n2_wo_hajime,n2_wo_moto_ni|meaning|を中心に=centered; をはじめ=beginning; をもとに=basis.|駅＿＿＿、店が並んでいる。|n2_wo_chuushin_ni|n2_wo_hajime:first; n2_wo_moto_ni:basis
g59b|n2_wo_chuushin_ni,n2_wo_hajime,n2_wo_moto_ni|meaning|をはじめ=headed by.|社長＿＿＿、全員が出席した。|n2_wo_hajime|n2_wo_chuushin_ni:center; n2_wo_moto_ni:basis
g60a|n2_ni_mukete,n2_ni_sakidatte,n2_ni_kotaete|meaning|に向けて=toward goal; に先立って=prior to; に応えて=respond.|試験＿＿＿、毎日勉強している。|n2_ni_mukete|n2_ni_sakidatte:before; n2_ni_kotaete:respond
g60b|n2_ni_mukete,n2_ni_sakidatte,n2_ni_kotaete|meaning|に応えて=in response.|ファンの声援＿＿＿、歌手は手を振った。|n2_ni_kotaete|n2_ni_mukete:direction; n2_ni_sakidatte:before
g61a|n2_ka_no_you_da,n3_furi_o_suru,n4_you_da|meaning|かのよう=as if; ふり=pretend; ようだ=seems.|彼は何も知らない＿＿＿ように振る舞った。|n2_ka_no_you_da|n3_furi_o_suru:needs ふり; n4_you_da:direct
g61b|n2_ka_no_you_da,n3_furi_o_suru,n4_you_da|meaning|ふりをする=pretend.|眠い＿＿＿をして、会議を抜け出した。|n3_furi_o_suru|n2_ka_no_you_da:counterfactual; n4_you_da:seems
g62a|n2_nuki_de,n2_nashi_ni,n3_zu_ni,n4_naide|connection|抜きで=without; なしには=without noun negative; ずに=verb; ないで=casual verb.|堅苦しい挨拶は＿＿＿で、乾杯しましょう。|n2_nuki_de|n2_nashi_ni:needs には; n3_zu_ni:verb; n4_naide:verb
g62b|n2_nuki_de,n2_nashi_ni,n3_zu_ni,n4_naide|connection|なしには requires negative.|彼女の協力＿＿＿には、この計画は成功しなかった。|n2_nashi_ni|n2_nuki_de:informal; n3_zu_ni:verb; n4_naide:verb
g63a|n2_shikamo,n2_sonoue,n2_omakeni,n2_sorenanoni,n2_tokoroga|meaning|しかも/その上=add; おまけに=add bad; それなのに=contrast; ところが=surprise.|雨が降ってきた。＿＿＿、風も強くなった。|n2_omakeni|n2_shikamo:neutral; n2_sonoue:neutral; n2_sorenanoni:contrast; n2_tokoroga:contrast
g63b|n2_shikamo,n2_sonoue,n2_omakeni,n2_sorenanoni,n2_tokoroga|meaning|それなのに=dissatisfaction.|毎日練習した。＿＿＿、試合に負けた。|n2_sorenanoni|n2_shikamo:addition; n2_sonoue:addition; n2_omakeni:addition; n2_tokoroga:neutral surprise
g64a|n2_tadashi,n2_mottomo,n2_nao,n2_tokorode|meaning|ただし=exception; もっとも=qualify; なお=extra; ところで=topic.|入場無料。＿＿＿、飲食は別料金です。|n2_tadashi|n2_mottomo:opinion; n2_nao:info; n2_tokorode:topic
g64b|n2_tadashi,n2_mottomo,n2_nao,n2_tokorode|meaning|ところで=topic change.|今日は楽しかったね。＿＿＿、明日の予定は?|n2_tokorode|n2_tadashi:exception; n2_mottomo:qualify; n2_nao:info
g65a|n2_kaneru,n2_nai_wake_ni_wa_ikanai,n3_wake_ni_wa_ikanai|meaning|かねる=refuse; ないわけにはいかない=must; わけにはいかない=can't.|その件についてはお答え＿＿＿ます。|n2_kaneru|n2_nai_wake_ni_wa_ikanai:wrong; n3_wake_ni_wa_ikanai:wrong
g65b|n2_kaneru,n2_nai_wake_ni_wa_ikanai,n3_wake_ni_wa_ikanai|meaning|わけにはいかない=cannot.|大事な試験なので、休む＿＿＿。|n3_wake_ni_wa_ikanai|n2_kaneru:masu-stem; n2_nai_wake_ni_wa_ikanai:means must
g66a|n2_to_itta,n2_wo_hajime,n2_wa_mochiron|connection|といった precedes noun; をはじめ; はもちろん.|犬や猫＿＿＿ペットを飼う人が増えた。|n2_to_itta|n2_wo_hajime:wrong; n2_wa_mochiron:wrong
g66b|n2_to_itta,n2_wo_hajime,n2_wa_mochiron|meaning|はもちろん=obvious.|この店は日本人＿＿＿、外国人にも人気だ。|n2_wa_mochiron|n2_to_itta:list; n2_wo_hajime:headed
g67a|n2_mai_1,n4_nai_tsumori,n3_wake_ni_wa_ikanai|formality|まい=written; ないつもり=neutral; わけにはいかない=cannot.|二度とこんな失敗はする＿＿＿と固く誓った。|n2_mai_1|n4_nai_tsumori:needs ない; n3_wake_ni_wa_ikanai:wrong
g67b|n2_mai_1,n4_nai_tsumori,n3_wake_ni_wa_ikanai|connection|ないつもり takes V-nai.|今年は海外旅行に行か＿＿＿です。|n4_nai_tsumori|n2_mai_1:dictionary; n3_wake_ni_wa_ikanai:wrong
g68a|n2_te_de_mo,n2_te_miseru,n3_you_to_suru|meaning|てでも=any cost; てみせる=prove; ようとする=try.|借金し＿＿＿、夢を実現させたい。|n2_te_de_mo|n2_te_miseru:prove; n3_you_to_suru:vol
g68b|n2_te_de_mo,n2_te_miseru,n3_you_to_suru|meaning|てみせる=I'll show.|今度こそ合格し＿＿＿。|n2_te_miseru|n2_te_de_mo:means; n3_you_to_suru:about
g69a|n2_ni_wataru,n3_ni_kakete,n2_o_tooshite|meaning|にわたって=range; にかけて=vague; を通じて=whole.|会議は三日間＿＿＿行われた。|n2_ni_wataru|n3_ni_kakete:needs から; n2_o_tooshite:medium
g69b|n2_ni_wataru,n3_ni_kakete,n2_o_tooshite|meaning|にかけて=from-through.|台風は九州＿＿＿四国＿＿＿上陸した。|n3_ni_kakete|n2_ni_wataru:range; n2_o_tooshite:medium
g70a|n2_nomi,n5_dake,n5_shika_nai|formality|のみ=written; だけ=neutral; しか〜ない.|入場できるのは関係者＿＿＿です。|n2_nomi|n5_dake:casual; n5_shika_nai:needs negative
g70b|n2_nomi,n5_dake,n5_shika_nai|connection|しか〜ない needs negative.|財布には百円＿＿＿あり＿＿＿。|n5_shika_nai|n2_nomi:affirmative; n5_dake:affirmative
```

### S3 GRAMMAR_N3
```
id|pattern|variants|level|cluster|subcluster|meaning_en|connection|particles_in_pattern|formality|spoken_only|polarity|main_clause|subject|tense_note|contrast_ids|nuance|example_jp|answer|example_en|trap
n3_okagede|〜おかげで／〜おかげだ|おかげだ,おかげか|N3|cause|positive-cause|thanks to; owing to|plain-form(na-adj/N+な)|おかげ,で|2|N|+|fact_past,pos_result|any|Past good result|n3_seide,n2_bakari_ni,n2_dake_ni|Credit given for good outcome; sarcastic use possible with bad results.|先生が教えてくれた＿＿＿、合格できました。|おかげで|Thanks to the teacher teaching me, I was able to pass.|せいで blames for bad result; fails with positive outcome 合格.
n3_seide|〜せいで／〜せいだ|せいか,せいだ|N3|cause|negative-cause|because of; due to|plain-form(na-adj/N+な)|せい,で|2|N|-|fact_past,neg_result|any|Past bad result|n3_okagede,n2_bakari_ni,n2_seika|Blame for negative result; assertive cause; main clause is bad outcome.|電車が遅れた＿＿＿、会議に遅刻した。|せいで|Because the train was delayed, I was late to the meeting.|おかげで is for good outcomes; fails because lateness is negative.
n3_kuse_ni|〜くせに|くせして|N3|concession|critical-contrast|even though; despite|plain-form(na-adj/N+な)|くせ,に|1|N|-|emotion_eval|diff|Speaker criticism of another|n2_mono_no,n2_nagara_mo,n2_ni_mo_kakawarazu|Criticism, contempt toward a person despite expectation; can't be used for oneself neutrally.|知らない＿＿＿、知ったかぶりをする。|くせに|He pretends to know even though he doesn't.|ものの is neutral; fails because the tone is contemptuous.
n3_wari_ni|〜わりに(は)|わりには|N3|concession|incongruous|considering; for|plain-form(na-adj/N+な)|わり,に,は|2|N|0|any|any|Expectation vs reality|n3_nishite_wa,n2_mono_no|Result differs from what's expected given the standard: 値段のわりに.|このレストランは値段の＿＿＿おいしい。|わりに|This restaurant is tasty for the price.|にしては compares with a typical standard of a person; fails with noun 値段 as quality-price.
n3_nishite_wa|〜にしては|にしては|N3|concession|incongruous|for; considering that|plain-form,N|にしては|2|N|0|any|any|Compares with expected standard|n3_wari_ni,n3_nitotte|Result unexpected for the subject: 子供にしては上手だ.|彼は初心者＿＿＿、とても上手だ。|にしては|He's very good for a beginner.|にとって shows point of view; fails because comparison with expectation.
n3_toshite|〜として(は)|としても|N3|standpoint-evaluation|capacity|as; in the capacity of|N|として|3|N|0|any|any|Role or status|n3_nitotte,n3_nikawatte|Role, status, qualification: 留学生として来日.|彼は医者＿＿＿働いている。|として|He works as a doctor.|にとって means from viewpoint; fails because role is expressed.
n3_nitotte|〜にとって(は)|にとっては|N3|standpoint-evaluation|viewpoint|for; to|N|にとって|3|N|0|any|any|Evaluation of importance, difficulty|n3_toshite,n2_ni_shitemireba|Evaluation from someone's standpoint: for me, important.|私＿＿＿、家族が一番大切だ。|にとって|For me, family is the most important thing.|として marks role; fails because the standpoint of evaluation is meant.
n3_nitsuite|〜について|につき,についての|N3|topic-regarding|topic|about; concerning|N|について|3|N|0|any|any|Topic of thought or speech|n3_nikanshite,n3_nitaishite,n2_wo_megutte|Neutral topic: about; used with 話す, 考える, 調べる.|環境問題＿＿＿レポートを書く。|について|I will write a report about environmental problems.|に対して needs target of an attitude or action; fails with a topic of writing.
n3_nikanshite|〜に関して／〜に関する|に関する|N3|topic-regarding|topic|regarding; in relation to|N|に,関して|4|N|0|any|any|More formal than について|n3_nitsuite,n3_nitaishite|Formal topic marker; adnominal に関する; broader relation than について.|この事件＿＿＿情報をお持ちの方はご連絡ください。|に関して|If you have information regarding this incident, please contact us.|に対して needs a target; fails because 'about the incident' is the topic.
n3_nitaishite|〜に対して／〜に対し|に対する,に対しては|N3|topic-regarding|target-contrast|toward; in contrast to|N|に,対して|3|N|0|any|any|Target of action or attitude, or contrast|n3_nitsuite,n3_nikanshite,n2_ni_hanshite|Direction of attitude/action to a person; or contrast: 兄に対して弟は.|お客様＿＿＿は、丁寧に対応しなければならない。|に対して|We must respond politely to customers.|について is topic; fails because the customer is the target of conduct.
n3_niyotte|〜によって／〜による|により,によると|N3|cause|cause-means|by; due to; depending on|N|によって|3|N|0|any|any|Cause, means, agent, variation|n2_shidai_2,n3_okagede,n2_ni_oujite|Multi-use: cause, means, passive agent, dependence: 国によって違う.|国＿＿＿習慣が違う。|によって|Customs differ depending on the country.|次第 means entirely depends; fails because it only shows variation.
n3_nikurabete|〜に比べて／〜に比べ|にくらべ|N3|comparison|comparison|compared to|N|に,比べて|3|N|0|any|any|Noun compared with|n2_ni_hanshite,n3_nitaishite|Compares two things: 去年に比べて; result in main clause.|去年＿＿＿、今年は雨が少ない。|に比べて|Compared to last year, there's less rain this year.|に対して contrasts as opposites; fails because simple comparison.
n3_nikawatte|〜に代わって／〜の代わりに|に代わり|N3|other|substitute|instead of; on behalf of|N|に,代わって|3|N|0|any|any|Substitute or alternative|n3_kawari_ni,n3_nikurabete|Take someone's place: 社長に代わって.|社長＿＿＿、副社長が挨拶した。|に代わって|On behalf of the president, the vice president gave a greeting.|に比べて is comparison; fails because substitution.
n3_kawari_ni|〜代わりに|かわりに|N3|other|substitute-compensation|instead; in exchange|V-dict,V-ta,N+の|代わり,に|2|N|0|any|any|Alternative or compensation|n3_nikawatte,n2_hanmen|In place of or in return for: 手伝う代わりに.|私が料理をする＿＿＿、あなたは皿を洗ってね。|代わりに|I'll cook, so you wash the dishes in return.|に代わって requires noun; fails after a verb clause.
n3_nishitagatte|〜にしたがって／〜に従って|に従い|N3|tendency-change|parallel-change|as; in accordance with|V-dict,N|に,したがって|3|N|0|any|any|Gradual change or following rule|n3_nitsurete,n2_ni_tomonatte,n3_totomoni|Following changes (A and B change together) or obeying rules/instructions.|年を取る＿＿＿、体力が落ちてきた。|にしたがって|As I get older, my stamina has declined.|と共に is simultaneity with same time; fails because B changes along with progress of A.
n3_nitsurete|〜につれて|につれ|N3|tendency-change|parallel-change|as; in proportion|V-dict,N|に,つれて|3|N|0|any|any|No volition in main clause|n3_nishitagatte,n2_ni_tomonatte,n3_totomoni|Gradual parallel change; main clause is change, not will.|時間がたつ＿＿＿、悲しみが薄れた。|につれて|As time passed, the sadness faded.|にともなって stresses scale; fails with natural personal feeling change.
n3_totomoni|〜とともに|と共に|N3|tendency-change|simultaneity|together with; at the same time|V-dict,N|と,ともに|3|N|0|any|any|Changes together or companions|n3_nitsurete|Along with: change in A and B; or doing with someone.|年齢＿＿＿、考え方も変わる。|とともに|As we age, ways of thinking change too.|につれて shows gradual proportional change; とともに also works but allows same-time events.
n3_ippouda|〜一方だ|いっぽうだ|N3|tendency-change|one-direction|keeps on; only|V-dict|一方,だ|3|N|-|any|any|Continues in one direction|n3_ippoude|Continuous change in one direction (often bad): 増える一方だ; or 〜ばかりだ.|物価は上がる＿＿＿。|一方だ|Prices only keep rising.|一方で contrasts; fails with sentence-final ending.
n3_ippoude|〜一方(で)|いっぽう,一方では|N3|contrast|contrast|on the other hand; while|plain-form|一方,で|3|N|0|any|any|Two sides or two subjects|n2_hanmen,n3_ippouda|Contrasting subject or aspects; also doing two things at the same time.|彼は会社員である＿＿＿、作家としても活動している。|一方で|He is a company employee while also working as a writer.|反面 stays with one subject's two sides; 一方で allows different subjects or parallel activities.
n3_tabi_ni|〜たびに／〜度に|度に|N3|time|every-time|every time; whenever|V-dict,N+の|たび,に|3|N|0|any|any|Repeated occasions|n3_goto_ni,n3_nitsurete|Each time X, Y happens; habitual.|この写真を見る＿＿＿、昔を思い出す。|たびに|Every time I see this photo, I remember the old days.|ごとに marks equal intervals; fails because each occasion is meant.
n3_goto_ni|〜ごとに|おきに|N3|time|interval|every; each|N,number|ごと,に|3|N|0|any|any|Interval or each unit|n3_tabi_ni,n3_okini|Every unit: 10分ごとに; each of a set.|このバスは十分＿＿＿来る。|ごとに|This bus comes every ten minutes.|たびに uses a verb to express occasions; fails with a time interval noun.
n3_okini|〜おきに|おきに|N3|time|interval-skip|every other|number|おき,に|3|N|0|any|any|Skips one unit|n3_goto_ni|Every other: 一日おき = every second day; skip counts.|薬は二日＿＿＿に飲んでください。|おき|Please take the medicine every other two days.|ごとに does not skip; おき skips in counting.
n3_saichuu_ni|〜最中に|さいちゅうに|N3|time|in-the-middle|in the middle of|V-te,N+の|最中,に|3|N|-|fact_past,surprise|diff|Past; interruption|n3_uchi_ni,n4_aida_ni|In the midst of an action, an unexpected thing (usually interruption) happens.|会議の＿＿＿に、地震が起きた。|最中|An earthquake occurred in the middle of the meeting.|うちに means while still; fails because an interruption in progress is meant.
n3_uchi_ni|〜うちに|うちに|N3|time|while-still|while; before it changes|V-dict,V-te,i-adj,na-adj+な,N+の|うち,に|3|N|0|will_ok,any|same|Main action done within a period|n4_aida_ni,n3_saichuu_ni,n3_nai_uchi_ni|Do something before situation changes: 若いうちに. Main clause is a deliberate action.|若い＿＿＿、いろいろな経験をしておきたい。|うちに|While I'm young, I want to gain various experiences.|間に is mere duration; fails because it's a chance before change.
n3_nai_uchi_ni|〜ないうちに|ないうちに|N3|time|before-change|before; while not yet|V-nai|ない,うち,に|3|N|0|will_ok|same|Main action before change|n3_uchi_ni,n4_mae_ni|Do before something happens: 忘れないうちに; before it changes.|雨が降らない＿＿＿、帰りましょう。|うちに|Let's go home before it rains.|前に is plain before; ないうちに adds the change is undesirable.
n3_tokoro_ni|〜ところに／〜ところへ|ところへ,ところを|N3|time|timing|just when|V-dict,V-te,V-ta|ところ,に|3|N|0|surprise|diff|Event interrupts|n3_saichuu_ni,n3_tokoro_datta|Someone/something arrives exactly when X is happening; ところを is for being caught.|勉強している＿＿＿、友達が来た。|ところに|A friend came just when I was studying.|最中に is usually followed by trouble; ところに can be neutral timing.
n3_tokoro_datta|〜ところだった|ところだった|N3|result|near-miss|almost; nearly|V-dict|ところ,だった|3|N|0|fact_past|any|Past; didn't happen|n3_kake|Nearly happened but didn't: 遅刻するところだった.|もう少しで車にぶつかる＿＿＿。|ところだった|I almost hit the car.|そうになる fits too; ところだった is for near miss events of being late or hit.
n3_te_hajimete|〜てはじめて|て初めて|N3|time|first-realization|only after; not until|V-te|て,はじめて|3|N|+|fact_past,emotion_eval|same|Past realization|n2_te_kara_denai_to,n2_te_koso|Only after doing X did I realize Y; positive realization.|病気になっ＿＿＿、健康の大切さがわかった。|て初めて|Only after becoming ill did I realize the value of health.|てから is sequence; fails because the realization only arises after the experience.
n3_tsuide_ni|〜ついでに|ついでに|N3|time|while-at-it|while at it|V-dict,V-ta,N+の|ついで,に|2|N|+|will_ok|same|Extra action during main action|n4_nagara,n2_ue_ni|Take the opportunity to do something extra: 買い物のついでに.|郵便局へ行く＿＿＿、手紙も出してきて。|ついでに|While you're going to the post office, mail this letter too.|ながら is simultaneous action; fails with an extra errand.
n3_tatoe_temo|たとえ〜ても|たとえ〜でも,どんなに〜ても|N3|concession|even-if|even if|V-te,i-adj-ku,N|たとえ,ても|3|N|0|will_ok|any|Hypothetical; strong will|n2_ni_shiro,n2_tatte_tokoro|Even in the extreme case; main clause expresses determination.|＿＿＿反対され＿＿＿、私は留学する。|たとえ…ても|Even if I'm opposed, I'll study abroad.|もし suggests condition without 'even'; fails with ても concession.
n3_toshitara|〜としたら／〜とすれば|とすると|N3|condition|supposition|if; supposing|plain-form|と,したら|3|N|0|any|any|Hypothetical thought|n4_tara_1,n3_toshite_mo|Supposing that X is the case; speaker reasoning about hypotheticals.|もし宝くじが当たった＿＿＿、何をしますか。|としたら|If you won the lottery, what would you do?|たら needs real conditions; fails when speaker supposes a premise.
n3_toshite_mo|〜としても|としたって|N3|concession|even-if|even if; even supposing|plain-form|と,しても|3|N|-|any|any|Hypothetical or fact|n2_ni_shiro,n3_toshitara|Even granting X, Y; followed by judgment.|行く＿＿＿、早めに予約したほうがいい。|としても|Even if you go, you should make a reservation early.|としたら gives suppositions; fails because contrast is made.
n3_nishitemo|〜にしても|にしたって|N3|concession|even-if|even if; either way|plain-form,N|にしても|3|N|0|any|any|Admission then judgement|n2_ni_shiro,n3_toshite_mo|Even considering X; also 'also X, too'; speaker judgement.|悪気がなかった＿＿＿、謝るべきだ。|にしても|Even if there was no ill intent, you should apologize.|からといって needs reason; fails because admission.
n3_karatoitte|〜からといって|からって|N3|concession|not-necessarily|just because|plain-form|から,といって|3|N|-|neg_result|any|Main clause negative|n2_to_itte_mo,n3_towa_kagiranai|Just because X, doesn't mean Y: usually with ない or とは限らない.|金持ちだ＿＿＿、幸せだとは限らない。|からといって|Just because he's rich doesn't mean he is happy.|ので is plain cause; fails because denial of an inference.
n3_wake_da|〜わけだ|わけです,というわけだ|N3|possibility-judgment|logical-conclusion|no wonder; that means|plain-form(na-adj/N+な)|わけ,だ|2|N|0|speaker_only|any|Present; naturally concluded|n3_ni_chigai_nai,n3_wake_ga_nai|Natural conclusion after reasoning, or restating: だから〜わけだ. Not prediction of future.|三年も住んでいたのか。どうりで日本語が上手な＿＿＿。|わけだ|You lived there three years. No wonder your Japanese is good.|はずだ expects based on reason; fails because the speaker is confirming a known fact.
n3_wake_dewa_nai|〜わけではない|わけじゃない|N3|possibility-judgment|partial-negation|it doesn't mean that|plain-form(na-adj/N+な)|わけ,では,ない|2|N|-|speaker_only|any|Present; denies inference|n2_to_iu_mono_dewa_nai,n3_towa_kagiranai|Denies the conclusion one might draw: not that…; partial negation.|嫌いな＿＿＿が、食べる時間がない。|わけではない|It's not that I dislike it, but I don't have time to eat.|はずがない denies possibility; fails because the speaker denies an assumed inference.
n3_wake_ga_nai|〜わけがない|わけない,はずがない|N3|possibility-judgment|impossibility|there's no way|plain-form(na-adj/N+な)|わけ,が,ない|2|N|-|speaker_only|any|Present; strong denial|n3_wake_dewa_nai,n2_mono_ka,n3_ni_chigai_nai|Strong subjective denial: it cannot be; speaker's conviction.|彼が犯人な＿＿＿。いつも優しい人だから。|わけがない|There's no way he's the culprit. He's always kind.|わけではない only partially denies; fails because absolute denial is expressed.
n3_wake_ni_wa_ikanai|〜わけにはいかない|わけにもいかない|N3|obligation|moral-impossibility|can't (because of circumstances)|V-dict|わけ,に,は,いかない|3|N|-|speaker_only|any|Present; social constraint|n2_nai_wake_ni_wa_ikanai,n2_zaru_wo_enai,n2_hoka_nai|Can't do X because of social or moral constraints, not ability.|大事な試験だから、休む＿＿＿。|わけにはいかない|It's an important exam, so I can't take a day off.|ざるを得ない means forced to; fails because refusal is expressed.
n3_ni_chigai_nai|〜に違いない|にちがいない|N3|possibility-judgment|strong-conjecture|must be; no doubt|plain-form,N|に,違いない|3|N|0|speaker_only|any|Speaker's firm belief|n2_ni_soui_nai,n3_ni_kimatte_iru,n4_kamoshirenai|Strong judgment based on evidence; written or spoken.|この足跡は犯人のもの＿＿＿。|に違いない|These footprints must be the culprit's.|かもしれない is mere possibility; fails because the conviction is strong.
n3_ni_kimatte_iru|〜に決まっている|に決まってる|N3|possibility-judgment|certainty|of course; surely|plain-form,N|に,決まって,いる|1|Y|0|speaker_only|any|Present; assertive|n3_ni_chigai_nai,n3_wake_ga_nai,n2_ni_soui_nai|Spoken assertive certainty based on common sense; often to refute.|あんなに練習したから、勝つ＿＿＿。|に決まっている|He practiced so much, so obviously he will win.|に違いない lacks the emphatic common-sense tone and is more written.
n3_towa_kagiranai|〜とは限らない|とも限らない|N3|possibility-judgment|not-necessarily|not always; not necessarily|plain-form|と,は,限らない|3|N|-|speaker_only|any|Present; partial denial|n3_wake_dewa_nai,n2_to_iu_mono_dewa_nai|Not always true: 高いからといって良いとは限らない.|有名な店だからといって、おいしい＿＿＿。|とは限らない|Just because a shop is famous, it's not necessarily delicious.|わけがない denies completely; fails because exceptions exist.
n3_mono_da|〜ものだ|ものだ|N3|standpoint-evaluation|general-truth|should; it's natural to|V-dict,i-adj,na-adj+な|もの,だ|3|N|0|speaker_only|any|Present; moral or feelings|n3_koto_da,n3_beki,n3_ta_mono_da|General truth, ought, or sentiment: 人は誰でも失敗するものだ.|子供は親の言うことを聞く＿＿＿。|ものだ|Children should listen to their parents.|ことだ is advice to a specific person; fails because general truth.
n3_ta_mono_da|〜たものだ|たものだ|N3|time|recollection|used to; would often|V-ta|もの,だ|3|N|0|fact_past|same|Nostalgic past habit|n3_mono_da|Nostalgic recollection of repeated past events.|子供のころは、よくこの川で泳い＿＿＿。|だものだ|When I was a child, I often used to swim in this river.|ことがある lacks nostalgia; fails because repeated nostalgic past habit.
n3_koto_da|〜ことだ|ことだ|N3|request-permission|advice|you should; it's best to|V-dict,V-nai|こと,だ|3|N|0|speaker_only|any|Present; advice to a person|n3_mono_da,n3_beki,n2_ni_koshita_koto_wa_nai|Advice, often from a superior; 〜ことだ without 'ni' ; not for oneself.|試験に合格したいなら、毎日勉強する＿＿＿。|ことだ|If you want to pass the exam, the thing to do is study every day.|べきだ expresses obligation or principle; fails because it's personal advice.
n3_koto_wa_nai|〜ことはない|までもない|N3|other|unnecessary|no need to|V-dict|こと,は,ない|3|N|0|speaker_only|any|Present; reassurance|n2_made_mo_nai,n3_koto_da|No need to do X: 心配することはない.|まだ時間があるから、急ぐ＿＿＿。|ことはない|There's still time, so there's no need to hurry.|ことだ gives advice to do; fails because the meaning is no need.
n3_beki|〜べきだ／〜べきではない|べきだ,べきではない,べき|N3|obligation|moral-duty|should; ought to|V-dict|べき,だ|3|N|0|speaker_only|any|Present; objective duty. する → するべき／すべき|n3_koto_da,n3_mono_da,n4_nakereba_naranai|Moral or rational duty; negative べきではない = shouldn't.|約束は守る＿＿＿。|べきだ|You should keep promises.|ことだ is advice; べきだ stresses what is right in principle.
n3_shika_nai|〜しかない|しかない|N3|obligation|only-option|have no choice but to|V-dict|しか,ない|2|N|0|speaker_only|any|Present; last resort|n2_hoka_nai,n2_zaru_wo_enai|Only option left; spoken form of ほかない.|バスがないなら、歩く＿＿＿。|しかない|If there are no buses, we have no choice but to walk.|ざるを得ない needs ない stem; fails because the connection is 歩く.
n3_dake_dewa_naku|〜だけでなく／〜ばかりでなく|ばかりでなく|N3|addition|not-only|not only; as well|plain-form(na-adj/N+な)|だけ,でなく|3|N|0|any|any|Followed by も|n2_bakari_ka,n2_wa_mochiron|Not only A but also B; B often with も or まで.|彼は歌が上手な＿＿＿、ダンスも上手だ。|だけでなく|He's good not only at singing but also at dancing.|どころか contradicts; fails because both are true.
n3_gachi|〜がちだ|がち|N3|tendency-change|tendency|apt to; tends to|V-masu-stem,N|がち|3|N|-|any|any|Negative habitual tendency|n3_gimi,n2_kanenai,n2_osore_ga_aru|Frequently, often negative: 病気がち, 忘れがち; habit or tendency.|冬は体調を崩し＿＿＿だ。|がち|In winter, I tend to get sick.|気味 refers to slight sign; がち refers to frequent tendency.
n3_gimi|〜気味|ぎみ|N3|tendency-change|slight-sign|slightly; a touch of|V-masu-stem,N|気味|3|N|-|any|any|Mild condition at the moment|n3_gachi,n3_ppoi|Slight symptom or sign at present, usually bad: 風邪気味, 疲れ気味.|最近、少し太り＿＿＿だ。|気味|Lately I've gained a little weight.|がち describes recurring tendency; fails because state of the moment.
n3_ppoi|〜っぽい|ぽい|N3|appearance|tendency-looks|-ish; tends to|V-masu-stem,N,i-adj-stem|っぽい|1|N|-|any|any|Impression; often negative|n3_gachi,n2_ge,n4_rashii|Having the quality of; sometimes negative: 子供っぽい, 怒りっぽい.|彼はまだ子供＿＿＿ところがある。|っぽい|He still has a childish side.|らしい means typical-of positively; fails because it's immature.
n3_darake|〜だらけ|だらけ|N3|appearance|full-of|full of; covered in|N|だらけ|2|N|-|any|any|Many unpleasant things|n3_gimi|Covered with or full of undesirable things: 間違いだらけ.|この文章は間違い＿＿＿だ。|だらけ|This text is full of mistakes.|いっぱい is neutral; だらけ is only for unpleasant quantities.
n3_kiru|〜切る／〜切れない|きれない|N3|extent-limit|complete|to the end; completely|V-masu-stem|切る|3|N|0|any|any|Complete or can't complete|n2_nuku,n3_kake|Do something completely: 使い切る; negative 切れない = cannot completely.|このお菓子は量が多くて、食べ＿＿＿ない。|切れ|There's so much of this snack I can't finish eating it.|抜く shows perseverance; fails because exhaustion of quantity.
n3_kake|〜かける／〜かけ|かけの|N3|time|half-done|half-done; about to|V-masu-stem|かけ|3|N|0|any|any|Interrupted action|n3_tokoro_datta,n3_kiru|Beginning but incomplete: 読みかけの本; also about to do.|机の上に読み＿＿＿の本がある。|かけ|There's a half-read book on the desk.|切る means completion; fails with interrupted action.
n3_au|〜合う|あう|N3|extent-limit|mutual|each other; mutually|V-masu-stem|合う|3|N|0|any|any|Reciprocal action|n3_naosu,n3_kiru|Mutual action between people: 話し合う, 助け合う.|兄弟で助け＿＿＿生活している。|合って|The siblings live helping each other.|返す is not mutual; fails with 'each other'.
n3_naosu|〜直す|なおす|N3|extent-limit|redo|do again; redo|V-masu-stem|直す|3|N|0|any|any|Redo or revise|n3_au,n3_kiru|Redo: 書き直す, やり直す; correct a mistake.|間違えたので、もう一度書き＿＿＿。|直す|I made a mistake, so I'll write it again.|返す means return; fails to mean redo.
n3_zurai|〜づらい／〜にくい|にくい|N3|extent-limit|difficulty|hard to; awkward|V-masu-stem|づらい|3|N|-|any|any|Emotional or physical discomfort|n2_gatai,n2_you_ga_nai|Hard to do because of discomfort; にくい is more objective difficulty.|この靴は大きくて、歩き＿＿＿。|づらい|These shoes are big and hard to walk in.|がたい is mental difficulty; fails with physical discomfort.
n3_sae|〜さえ|でさえ|N3|emphasis|even|even; not even|N,V-masu-stem|さえ|3|N|0|any|any|Extreme example|n3_sae_ba,n3_koso|Even X (extreme) is true; so everything else is too.|忙しくて、食事をする時間＿＿＿ない。|さえ|I'm so busy I don't even have time to eat.|こそ emphasizes the one true thing; fails because extreme example.
n3_sae_ba|〜さえ〜ば|さえすれば|N3|condition|sufficient-condition|if only; as long as|N,V-masu-stem|さえ,ば|3|N|+|any|any|Only one condition needed|n3_sae,n4_ba|If only X, everything works out: 時間さえあれば.|お金＿＿＿あれ＿＿＿、何でもできる。|さえ…ば|If I just had money, I could do anything.|だけ doesn't pair with ば for sufficient condition; fails.
n3_koso|〜こそ|からこそ|N3|emphasis|precisely|precisely; the very|N,plain-form|こそ|3|N|+|any|any|Emphasizes noun|n3_sae,n2_kara_koso|Emphasizes: 今度こそ; 'precisely'; pairs with から, て.|今年＿＿＿、必ず合格したい。|こそ|This year, I definitely want to pass.|さえ gives an extreme example; fails because emphasis on a particular occasion.
n3_mama|〜まま|ままで|N3|other|as-is|as it is; unchanged|V-ta,V-nai,i-adj,na-adj+な,N+の|まま|3|N|0|any|any|State left unchanged|n2_ppanashi,n3_zu_ni|Unchanged state while another action happens: 靴を履いたまま.|窓を開けた＿＿＿寝てしまった。|まま|I fell asleep with the window open.|っぱなし is negligence; まま is neutral unchanged state.
n3_zu_ni|〜ずに|なしで|N3|other|without|without doing|V-nai-stem|ず,に|3|N|0|any|same|する→せずに|n2_koto_naku,n4_naide|Without doing: 食べずに行く; する → せず.|朝ご飯を食べ＿＿＿学校へ行った。|ずに|I went to school without eating breakfast.|ないで is the same but spoken; ずに is more written.
n3_nai_koto_wa_nai|〜ないことはない|なくはない|N3|possibility-judgment|weak-possibility|not impossible; could|V-nai,i-adj-ku,na-adj+じゃ|ない,こと,は,ない|3|N|0|speaker_only|any|Present; hesitant admit|n3_towa_kagiranai,n3_wake_dewa_nai|Hesitant admission that something is possible; double negative.|難しいが、やれ＿＿＿。|ないことはない|It's difficult, but it's not impossible to do.|ことはない means no need; fails because double negative is the form.
n3_te_shikata_ga_nai|〜てしかたがない／〜てしょうがない|てしょうがない|N3|extent-limit|spontaneous-emotion|can't help; extremely|V-te,i-adj-ku,na-adj|て,しかた,が,ない|2|N|0|emotion_eval,speaker_only|any|Speaker's feeling|n2_te_naranai,n3_te_tamaranai|Strong feeling or physical sensation you can't control.|試験が心配＿＿＿。|でしかたがない|I'm extremely worried about the exam.|てならない is more written; fails in spoken ending.
n3_te_tamaranai|〜てたまらない|てたまらない|N3|extent-limit|unbearable|can't stand; extremely|V-te,i-adj-ku,na-adj|て,たまらない|3|N|0|emotion_eval,speaker_only|any|Present; sensation|n3_te_shikata_ga_nai,n2_te_naranai|Feeling or sensation unbearable: 眠くてたまらない.|昨日の夜は暑くて、眠れ＿＿＿。|なくてたまらない|It was so hot last night that I couldn't stand it.|ずにはいられない concerns impulsive action; fails because feeling intensity is meant.
n3_hodo|〜ほど|ほど|N3|extent-limit|degree|to the extent that|plain-form,N,number|ほど|3|N|0|any|any|Extent of degree|n3_kurai,n3_ba_hodo,n3_hodo_nai|Degree or extent: 泣きたいほど; noun+ほど.|涙が出る＿＿＿嬉しかった。|ほど|I was so happy that tears came out.|くらい is more casual but similar; ほど is a bit stronger and written.
n3_kurai|〜くらい／〜ぐらい（程度）|ぐらい|N3|extent-limit|degree-minimum|about; as much as|plain-form,N,number|くらい|2|N|0|any|any|Degree or minimum|n3_hodo,n3_hodo_nai|Extent or low level: 死ぬくらい; minimum level: これくらい.|歩けない＿＿＿疲れた。|くらい|I was so tired that I couldn't walk.|ほどない needs comparison; fails because it's degree description.
n3_ba_hodo|〜ば〜ほど|ほど|N3|tendency-change|proportion|the more…the more|V-ba,i-adj-ba,na-adj+なら|ば,ほど|3|N|0|any|any|Same word repeated|n3_nitsurete,n3_hodo|The more X, the more Y; same word repeated.|練習すれ＿＿＿練習する＿＿＿上手になる。|ば…ほど|The more you practice, the better you get.|につれて describes gradual change; fails with repeated word structure.
n3_hodo_nai|〜ほど〜ない|ほど〜ない|N3|comparison|negative-comparison|not as…as|N|ほど,ない|3|N|0|any|any|Negative comparative|n3_kurai|X is not as ~ as Y: 東京ほど人が多くない.|大阪＿＿＿人は多く＿＿＿。|ほど…ない|There aren't as many people as in Osaka.|より takes affirmative; fails because the sentence is negative.
n3_toiu_koto_da|〜ということだ／〜とのことだ|とのことだ|N3|conjecture-hearsay|hearsay|I hear that|plain-form|と,いう,こと,だ|3|N|0|any|any|Hearsay with source|n4_souda_2,n3_rashii,n3_toka|Reported information; also meaning "that means" in conclusion.|部長は今日お休みだ＿＿＿。|ということだ|I heard the manager is off today.|そうだ fine; ということだ is more formal and often reported messages.
n3_toiu_noha|〜というのは|ってのは|N3|topic-regarding|definition|as for; it means|N,plain-form|と,いう,のは|2|N|0|any|any|Explains or defines|n3_toiu_koto_da,n3_nitsuite|Topic with explanation: 〜というのは〜のことだ; or reason.|「めでたい」＿＿＿、おめでたいという意味だ。|というのは|"Medetai" means congratulatory.|についてはdoes not introduce a definition; fails because explanation follows.
n3_toka|〜とか|とか|N3|conjecture-hearsay|vague-hearsay|something like; I heard|plain-form|とか|1|Y|0|any|any|Uncertain hearsay|n3_toiu_koto_da,n3_tte|Vague hearsay or examples: 彼は結婚するとか.|山田さんは来月転勤する＿＿＿。|とか|I heard Yamada is transferring next month or something.|ということだ is clearer hearsay; fails in vague casual style.
n3_tte|〜って|って|N3|topic-regarding|casual-quote|that; as for|plain-form,N|って|1|Y|0|any|any|Spoken|n3_toiu_noha,n3_toka|Casual form of と・というのは・と言っていた: 田中さんって誰?|＿＿＿誰のことですか。|って|Who is that?|は is plain topic; って is casual quotation and definition.
n3_rashii|〜らしい|らしい|N3|conjecture-hearsay|hearsay-typical|apparently; typical of|plain-form,N|らしい|2|N|0|any|any|Hearsay or typical quality|n3_ppoi,n4_souda_2,n4_you_da|Hearsay from outside info; or ideal quality: 男らしい.|ニュースによると、明日は雪が降る＿＿＿。|らしい|According to the news, it will snow tomorrow.|ようだ is direct observation; fails because information is from news.
n3_you_ni_iu|〜ように言う／〜ように頼む|ようにと|N3|request-permission|indirect-request|tell someone to|V-dict,V-nai|よう,に|3|N|0|any|any|Indirect command|n5_te_kudasai,n4_naide_kudasai|Indirect request or instruction: 医者は安静にするように言った.|先生は私に、宿題を出す＿＿＿言った。|ように|The teacher told me to hand in the homework.|ことと is possible; fails because of the usual indirect command pattern.
n3_ni_kagiru|〜に限る|にかぎる|N3|standpoint-evaluation|best-choice|nothing beats; best is|V-dict,N|に,限る|2|N|+|speaker_only|any|Present; opinion|n2_ni_koshita_koto_wa_nai,n2_ni_kagitte|Best choice: 夏はビールに限る.|寒い日は鍋料理＿＿＿。|に限る|On cold days, nothing beats hot pot.|に越したことはない is general advice; に限る is subjective preference.
n3_toori_ni|〜とおりに／〜どおりに|どおり|N3|other|as-is|as; in accordance|V-dict,V-ta,N+の,N|とおり,に|3|N|0|any|any|N is の-less in どおり|n2_ni_sotte,n3_mama|Exactly as said or shown: 説明のとおりに.|先生に言われた＿＿＿やってみた。|とおりに|I tried doing it the way the teacher told me.|まま keeps state; fails because following instructions.
n3_furi_o_suru|〜ふりをする|ふり|N3|appearance|pretend|pretend to|plain-form(na-adj/N+な)|ふり,を,する|3|N|0|any|same|Intentional pretense|n3_ppoi,n2_ka_no_you_da|Pretend: 知らないふりをする; deceiving.|眠い＿＿＿をして、会議を抜け出した。|ふり|I pretended to be sleepy and slipped out of the meeting.|ようだ is appearance, not intention; fails because intentional pretense.
n3_you_to_suru|〜(よ)うとする|ようとした|N3|intention-will|attempt|try to; about to|V-vol|う,よう,と,する|3|N|0|any|same|Attempt or beginning to|n3_kake,n4_te_miru|Try or be about to: 出かけようとしたとき電話が鳴った.|家を出よう＿＿＿とき、電話が鳴った。|とした|Just as I was about to leave, the phone rang.|てみる means try with result; fails because it's about to.
n3_sou_ni_nai|〜そうにない／〜そうもない|そうもない|N3|conjecture-hearsay|negative-appearance|doesn't look like it will|V-masu-stem|そう,に,ない|3|N|-|speaker_only|any|Present; prediction|n4_souda_1,n3_wake_ga_nai|Doesn't seem likely to happen: 雨がやみそうにない.|この仕事は今日中に終わり＿＿＿。|そうにない|This work doesn't look like it will be finished today.|なさそう is for adjectives and ない; fails because verb prediction.
n3_ni_kakete|〜から〜にかけて|にかけて|N3|extent-limit|range-vague|from…through|N|から,にかけて|3|N|0|any|any|Vague range|n2_ni_wataru|Vague range: 春から夏にかけて; not exact ending.|台風は九州＿＿＿四国＿＿＿上陸した。|から…にかけて|The typhoon landed from Kyushu through Shikoku.|まで has exact endpoints; fails with an uncertain range.
n3_buri_ni|〜ぶり(に)|ぶり|N3|time|interval-since|for the first time in|number,N|ぶり,に|3|N|0|fact_past|any|Past interval|n3_goto_ni,n3_okini|After an interval: 三年ぶり; 'for the first time in…'|兄に会うのは三年＿＿＿です。|ぶり|It's my first time seeing my brother in three years.|ごとに means every; fails because gap since last time.
n3_ta_bakari|〜たばかり|たばかりだ,たばかりの|N3|time|just-done|have just done|V-ta|ばかり|2|N|0|any|any|Past action felt recent|n3_tate,n4_tokoro_da|Speaker feels the action is recent; the actual time span can be long.|彼は去年日本に来た＿＿＿なのに、もう日本語が上手だ。|ばかり|He only came to Japan last year, yet his Japanese is already good.|ところ fails: ところだ means right after the action, not last year.
n3_tate|〜たて|たての|N3|time|fresh-state|freshly done|V-masu-stem|なし|2|N|+|any|any|Fresh state|n3_ta_bakari|Describes a thing that was just made or done and is still fresh.|焼き＿＿＿のパンは本当においしい。|たて|Freshly baked bread is really delicious.|ばかり fails: it needs V-ta, not a V-masu stem.
n3_te_bakari|〜てばかりいる|てばかりだ|N3|extent-limit|only-doing|do nothing but|V-te|ばかり|2|N|-|emotion_eval|same|Ongoing habit|n4_bakari|Criticizes someone for doing only one thing; usually negative.|弟は毎日ゲームを＿＿＿ばかりいる。|して|My brother does nothing but play games every day.|する fails: ばかりいる needs the V-te form.
n3_to_ieba|〜といえば|といえば,というと|N3|topic-regarding|association|speaking of|N|と|2|N|0|any|any|None|n3_nitsuite|Raises an associated topic that the previous word reminds the speaker of.|日本料理＿＿＿、やはり寿司が一番有名だ。|といえば|Speaking of Japanese food, sushi is the most famous.|について fails: it needs a topic that is discussed, not associated.
n3_mitai|〜みたいだ|みたいな,みたいに|N3|conjecture-hearsay|conjecture|seems like|plain-form(na-adj/N+な)|なし|1|Y|0|any|any|Present or past|n3_rashii,n4_you_da|Casual spoken equivalent of ようだ based on speaker's impression.|あの人、先生＿＿＿だね。|みたい|That person seems like a teacher.|らしい fails: らしい would require a hearsay or typical flavor.
n3_koto_ni_natte_iru|〜ことになっている|こととなっている|N3|obligation|rule|it is the rule that|V-dict|こと,に|2|N|0|any|any|Present rule|n3_koto_ni_shite_iru|Rule, custom or arrangement decided externally.|この寮では、夜十時以降は静かにする＿＿＿。|ことになっている|In this dormitory, it is the rule to be quiet after 10 pm.|ことにしている fails: it is a personal decision, not a rule imposed by others.
n3_koto_ni_shite_iru|〜ことにしている|ことにしてある|N3|intention-will|habit|make it a rule to|V-dict|こと,に|2|N|0|any|same|Present habit|n3_koto_ni_natte_iru|Personal rule or habit the speaker has decided to keep.|私は毎朝ジョギングする＿＿＿。|ことにしている|I make it a rule to jog every morning.|ことになっている fails: it describes an external rule, not the speaker's own habit.
n3_ba_yokatta|〜ばよかった|たらよかった|N3|other|regret|should have done|V-ba|ば|2|N|-|emotion_eval|same|Past regret|n3_beki|Expresses regret about an action not taken in the past.|もっと早く病院に行っておけ＿＿＿。|ばよかった|I should have gone to the hospital earlier.|べきだった fails: べき attaches to the dictionary form, not the ば form.
n3_shi|〜し|し、〜し|N3|cause|listing-reasons|and what is more|plain-form|し|2|N|0|any|any|None|n4_kara|Lists multiple reasons or properties and implies there are more.|この店は安い＿＿＿、おいしいし、よく行きます。|し|This shop is cheap, tasty, and I go often.|から fails: it gives one reason and cannot list parallel items.
```

### S4 ELIMINATION_HEURISTICS
```
rule_id|trigger_in_sentence|eliminate_ids|keep_ids|explanation
h01|Blank follows V-masu stem and main clause is a promise or request (ご連絡します／お送りします)|n2_totan,n2_yaina_ya|n2_shidai_1|とたん and やいなや describe realized events; only 次第 allows will or request in the main clause.
h02|Blank follows V-ta and main clause is a sudden unexpected past event|n2_shidai_1,n2_yaina_ya|n2_totan|次第 attaches to V-masu stem; やいなや to V-dict; V-ta plus sudden surprise is とたん.
h03|Blank follows V-dict and the sentence is a formal news-style past event|n2_totan,n2_shidai_1|n2_yaina_ya|Only や否や takes dictionary form among the three and is written style.
h04|Main clause is gratitude or a good result (合格できた／助かった)|n3_seide,n2_bakari_ni,n2_seika|n3_okagede|Positive result needs おかげで; blame and bad-result patterns fail.
h05|Main clause is a bad result or regret (失敗した／遅れた)|n3_okagede,n2_dake_ni|n3_seide,n2_bakari_ni|Bad outcome rules out おかげで; だけに expects a result matching the reason.
h06|Main clause contains a request, command, invitation or volition|n2_mono_dakara,n3_seide|n4_kara|ものだから and せいで report facts; only から (and sometimes ので) allow requests.
h07|Preceding clause is a fact and main clause expresses a contrasting stance, not an opinion on a noun|n2_nagara_mo,n2_tsutsu_mo|n2_mono_no,n2_ni_mo_kakawarazu|ながらも and つつも need the same subject doing both; ものの and にもかかわらず allow any subject.
h08|Blank follows a noun and the sentence says regardless of the pair (有無／男女／大小)|n2_ni_mo_kakawarazu|n2_ni_kakawarazu|Opposite pairs take にかかわらず without も; にもかかわらず needs a stated contrasting fact.
h09|Blank follows V-nai stem (せ／行か) and the sentence says no choice|n2_hoka_nai,n3_shika_nai|n2_zaru_wo_enai|Only ざるを得ない attaches to the V-nai stem form; ほかない takes dictionary form.
h10|Blank follows V-dict and means the only way is X|n2_zaru_wo_enai|n2_hoka_nai,n3_shika_nai|These attach to dictionary form; ざる needs the V-nai stem.
h11|Sentence has 〜ないわけにはいかない and speaker must do an unwelcome duty|n2_hoka_nai,n3_wake_ga_nai|n2_nai_wake_ni_wa_ikanai|Double negation with わけにはいかない is obligation from social pressure; わけがない means impossible.
h12|Blank is followed by a noun and speaker discusses a dispute or debate|n3_nitsuite,n3_nikanshite|n2_wo_megutte|議論／争い／対立 around a topic take をめぐって.
h13|Blank follows a noun and the person receiving an action is the target (質問／要求／態度)|n3_nitsuite,n3_nikanshite|n3_nitaishite|Direction of attitude or action toward a person is に対して.
h14|Blank follows a noun and a mere topic is discussed (調べる／書く／話す)|n3_nitaishite,n3_nitotte|n3_nitsuite,n3_nikanshite|について and に関して mark the subject matter; に対して needs a target.
h15|Blank follows a noun and a viewpoint or evaluator appears (私には／学生には)|n3_nitsuite,n3_nitaishite|n3_nitotte|Standpoint of a person or group evaluating something is にとって.
h16|Blank follows V-masu stem and the sentence warns of a bad possibility|n2_osore_ga_aru,n2_kaneru|n2_kanenai|かねない means may well do something bad; かねる is refusal or inability.
h17|Blank follows V-masu stem and the sentence refuses politely (お答えいたし＿＿)|n2_kanenai|n2_kaneru|かねる means unable or unwilling; かねない is a danger.
h18|Blank follows V-dict or N+の and the sentence is a formal warning of risk|n2_kanenai,n3_gachi|n2_osore_ga_aru|おそれがある attaches to plain form or noun+の and appears in written notices.
h19|Blank follows V-masu stem and describes a repeated unwelcome tendency|n2_osore_ga_aru,n2_kanenai|n3_gachi|がち is habitual tendency; かねない is a single risk.
h20|Blank follows V-masu stem and expresses a slight state like feeling (風邪＿＿)|n3_gachi|n3_gimi|気味 describes a slight sensation or trend; がち is frequent habit.
h21|Blank follows V-ta/V-nai/N+の and the speaker pitches a reason matching expectation (さすが／だけに)|n3_seide,n3_okagede|n2_dake_ni,n2_dake_atte|だけに and だけあって link the reason to a fitting result; せいで and おかげで judge blame or thanks.
h22|Blank follows a noun and sentence says as expected from being X (さすが＋専門家)|n2_dake_ni|n2_dake_atte|だけあって praises a positive result; だけに can also give a regrettable result.
h23|Blank follows a time word and notice states limited availability|n2_ni_kagitte,n2_ni_kagirazu|n2_ni_kagiri|Notices use に限り; に限って means unluckily on that day; に限らず means not only.
h24|Sentence says unluckily it happened only on that occasion|n2_ni_kagiri|n2_ni_kagitte|Bad luck connected to a specific condition is に限って.
h25|Blank follows V-ta and conveys sudden discovery with と or ところ|n2_totan|n2_tokoro_ta|ところ plus discovery is a result found after doing; とたん is automatic sudden change.
h26|Clause ends with ないうちに and means before something changes|n3_uchi_ni|n3_nai_uchi_ni|Negative before-clause takes ないうちに; 間に needs a duration.
h27|Blank contains 最中 and main clause is an interruption|n3_uchi_ni|n3_saichuu_ni|最中に is during peak of an ongoing action, followed by a sudden event.
h28|Blank follows V-ta and the sentence says after a long time of effort (あげく／末に)|n2_totan|n2_ageku,n2_sue_ni|あげく is negative; 末に is neutral and may be positive; both mean after prolonged effort.
h29|Sentence is spoken (よ／ね／じゃん) and option is a written form (やいなや／ずにはいられない／のみ)|n2_yaina_ya,n2_nomi,n2_ni_soui_nai|n3_tte,n2_mono_ka|Casual spoken ending rules out stiff written patterns.
h30|Sentence is a formal notice or news and option is spoken or colloquial|n3_tte,n2_mono_ka|n2_ni_kagiri,n2_ni_oite|Official wording favors に限り and において, not spoken contractions.
```

### S5 STAR_ORDERING
```
item_id|sentence_with_4_slots|chunk_A|chunk_B|chunk_C|chunk_D|correct_order|star_answer|key_pattern_id|hint
s01|ドアを＿1＿ ＿2＿ ★ ＿4＿。|飛び出してきた|とたん|開けた|犬が|C-B-D-A|D|n2_totan|V-ta locks とたん; 開けた is directly followed by とたん.
s02|資料が＿1＿ ＿2＿ ★ ＿4＿。|次第|すぐに|ご連絡します|届き|D-A-B-C|B|n2_shidai_1|V-masu stem plus 次第 are adjacent; 次第 precedes the main clause.
s03|この仕事は＿1＿ ＿2＿ ★ ＿4＿応募できます。|有無に|経験の|誰でも|かかわらず|B-A-D-C|D|n2_ni_kakawarazu|Noun pair 有無に is followed by かかわらず.
s04|社長の指示なので、＿1＿ ★ ＿3＿ ＿4＿。|得ない|せざるを|この条件で|契約|C-D-B-A|D|n2_zaru_wo_enai|N+せざるを得ない; する becomes せ.
s05|彼女は＿1＿ ＿2＿ ★ ＿4＿。|優勝|予想に|反して|してしまった|B-C-A-D|A|n2_ni_hanshite|N+に反して is a fixed adjacent unit.
s06|長い話し合いの＿1＿ ＿2＿ ★ ＿4＿。|計画が|決まった|末に|ようやく|C-D-A-B|A|n2_sue_ni|N+の末に attaches directly to the noun phrase.
s07|収入に＿1＿ ＿2＿ ★ ＿4＿決まる。|納める|額が|税金の|応じて|D-A-C-B|C|n2_ni_oujite|N+に応じて then a noun modifier clause.
s08|人口の増加に＿1＿ ★ ＿3＿ ＿4＿なった。|深刻に|伴って|不足が|住宅|B-D-C-A|D|n2_ni_tomonatte|N+に伴って, then the result clause.
s09|新しい法案を＿1＿ ＿2＿ ★ ＿4＿続いている。|国会で|激しい|めぐって|議論が|C-A-B-D|B|n2_wo_megutte|を+めぐって; the modifier 激しい precedes 議論.
s10|急いでいる日に＿1＿ ＿2＿ ★ ＿4＿。|電車が|遅れる|いつも|限って|D-A-C-B|C|n2_ni_kagitte|に限って starts the unlucky main clause.
s11|見た目は＿1＿ ＿2＿ ★ ＿4＿。|最高だ|ともかく|味は|本当に|B-C-D-A|D|n2_wa_tomokaku|N+はともかく then the focus noun.
s12|彼は＿1＿ ＿2＿ ★ ＿4＿。|話せる|ばかりか|フランス語も|英語|D-B-C-A|C|n2_bakari_ka|N+ばかりか then the added element with も.
s13|彼は貯金する＿1＿ ＿2＿ ★ ＿4＿。|している|ばかり|どころか|借金|C-D-B-A|B|n2_dokoro_ka|V-dict+どころか then the opposite fact.
s14|無理を続けると、＿1＿ ＿2＿ ★ ＿4＿気をつけてください。|なり|ので|病気に|かねない|C-A-D-B|D|n2_kanenai|V-masu stem+かねない then a reason particle.
s15|その件は、＿1＿ ＿2＿ ★ ＿4＿。|立場では|しかねます|お答え|私の|D-A-C-B|C|n2_kaneru|お+V-masu+しかねる is a polite refusal.
s16|彼の行動は＿1＿ ＿2＿ ★ ＿4＿。|しがたい|私には|どうしても|理解|B-C-D-A|D|n2_gatai|V-masu stem+がたい at the end.
s17|連絡先が＿1＿ ＿2＿ ★ ＿4＿。|しようがない|わからない|連絡|ので|B-D-C-A|C|n2_you_ga_nai|V-masu stem+ようがない; the noun comes first.
s18|試験の＿1＿ ＿2＿ ★ ＿4＿。|ならない|気に|なって|結果が|D-B-C-A|C|n2_te_naranai|V-te+ならない closes the sentence.
s19|上司に誘われたので、＿1＿ ＿2＿ ★ ＿4＿。|飲み会に|今夜の|わけにはいかない|行かない|B-A-D-C|D|n2_nai_wake_ni_wa_ikanai|V-nai+わけにはいかない closes the sentence.
s20|それは＿1＿ ＿2＿ ★ ＿4＿。|のだ|噂に|すぎない|単なる|D-B-C-A|C|n2_ni_suginai|N+にすぎない needs the modifier 単なる first.
s21|免許は＿1＿ ＿2＿ ★ ＿4＿。|車を|取った|買う余裕はない|ものの|B-D-A-C|A|n2_mono_no|V-ta+ものの then a contrasting clause.
s22|今から＿1＿ ＿2＿ ★ ＿4＿。|どうせ|急いだ|ところで|間に合わない|B-C-A-D|A|n2_tatte_tokoro|V-ta+ところで leads to a negative result.
s23|会議には＿1＿ ＿2＿ ★ ＿4＿。|出席した|はじめ|全員が|社長を|D-B-C-A|C|n2_wo_hajime|を+はじめ follows the lead noun.
s24|この店は＿1＿ ＿2＿ ★ ＿4＿。|いつも|問わず|混んでいる|昼夜を|D-B-A-C|A|n2_wo_towazu|を+問わず is a fixed adjacent unit.
s25|さすが＿1＿ ＿2＿ ★ ＿4＿分かりやすい。|だけ|専門家|あって|説明が|B-A-C-D|C|n2_dake_atte|N+だけあって; the reason comes before the result.
```

### S6 ERROR_HUNT
```
item_id|wrong_sentence|wrong_part|corrected_part|violated_dimension|explanation|pattern_id
e01|ドアを開けるとたん、猫が飛び出してきた。|開けるとたん|開けたとたん|connection|とたん attaches to past V-ta, not dictionary form.|n2_totan
e02|空港に着いたとたん、すぐにご連絡いたします。|着いたとたん|着き次第|main_clause|とたん is a past fact; intention requires 次第.|n2_shidai_1
e03|先生のおかげで、試験に落ちてしまった。|おかげで|せいで|polarity|おかげで needs a good result; failing needs せいで.|n3_okagede
e04|嘘をついたばかりに、信用を得ることができた。|信用を得ることができた|信用を失ってしまった|polarity|ばかりに leads to a bad result.|n2_bakari_ni
e05|彼は貯金するどころか、貯金をたくさんしている。|貯金をたくさんしている|借金ばかりしている|polarity|どころか must be followed by the opposite or extreme.|n2_dokoro_ka
e06|会議の最中に、休憩を取りましょう。|会議の最中に|会議が終わったら|main_clause|最中に is followed by a sudden event, not an invitation.|n3_saichuu_ni
e07|若かったうちに、いろいろな経験をしておきたい。|若かったうちに|若いうちに|tense|うちに takes dictionary or present-state form for a period to use.|n3_uchi_ni
e08|引き受けた以上は、責任を持たなくてもいい。|責任を持たなくてもいい|責任を持たなければならない|main_clause|以上は leads to duty or resolve.|n2_ijou_wa
e09|経験の有無にもかかわらず、誰でも応募できます。|にもかかわらず|にかかわらず|particle|With opposite pairs meaning regardless, use にかかわらず without も.|n2_ni_kakawarazu
e10|私は勉強しないくせに、合格したいと思っている。|私は|彼は|subject|くせに is used to criticize another person.|n3_kuse_ni
e11|彼は事実を知るながらも、何も言わなかった。|知るながらも|知りながらも|connection|ながらも takes V-masu stem.|n2_nagara_mo
e12|この部屋は狭いつつも、とても使いやすい。|狭いつつも|狭いながらも|connection|つつも attaches only to verbs; adjectives take ながらも.|n2_tsutsu_mo
e13|社長の命令なので、転勤しざるを得ない。|しざるを得ない|せざるを得ない|connection|する becomes せ before ざるを得ない.|n2_zaru_wo_enai
e14|あの映画を見ると、泣くずにはいられない。|泣くずには|泣かずには|connection|ずにはいられない takes V-nai stem.|n2_zu_ni_wa_irarenai
e15|このままでは、事業が成功しかねない。|成功しかねない|失敗しかねない|polarity|かねない expresses a bad possibility.|n2_kanenai
e16|予想を反して、結果は大差だった。|予想を反して|予想に反して|particle|に反して requires に.|n2_ni_hanshite
e17|遺産にめぐって、親戚が争っている。|遺産にめぐって|遺産をめぐって|particle|をめぐって requires を.|n2_wo_megutte
e18|調査結果を基づいて、計画を立てた。|調査結果を基づいて|調査結果に基づいて|particle|に基づいて requires に.|n2_ni_motozuite
e19|収入に応じて、税金を決まる。|税金を決まる|税金が決まる|particle|決まる is intransitive and takes が.|n2_ni_oujite
e20|彼は英語ばかりか、フランス語は話せない。|フランス語は話せない|フランス語も話せる|polarity|ばかりか adds a stronger positive element with も.|n2_bakari_ka
e21|さすが専門家だけあって、説明がわかりにくい。|わかりにくい|わかりやすい|polarity|だけあって praises; result must be positive.|n2_dake_atte
e22|時間に厳しい彼のことだから、きっと遅刻した。|遅刻した|遅刻しないだろう|tense|ことだから predicts with だろう, not a past fact.|n2_koto_dakara
e23|忙しかったものだから、手伝ってください。|ものだから|から|main_clause|ものだから cannot be followed by a request.|n2_mono_dakara
e24|電車が遅れたおかげで、会議に遅刻した。|おかげで|せいで|polarity|Bad outcome requires せいで.|n3_seide
e25|努力しない限り、成功できる。|成功できる|成功できない|main_clause|ない限り is followed by a negative result.|n2_nai_kagiri
e26|社会は大きく変わるつつある。|変わるつつある|変わりつつある|connection|つつある takes V-masu stem.|n2_tsutsu_aru
e27|さんざん悩んだあげく、結局うまくいった。|結局うまくいった|結局やめてしまった|polarity|あげく leads to an unfavorable result.|n2_ageku
e28|三年間悩んだの末に、やっと決めた。|悩んだの末に|悩んだ末に|connection|末に attaches to V-ta or N+の, not V-ta+の.|n2_sue_ni
e29|先着100名様に限って、プレゼントいたします。|に限って|に限り|formality|Notice-style offers use に限り; に限って is for bad luck.|n2_ni_kagiri
e30|窓を開けたっぱなしで出かけてしまった。|開けたっぱなし|開けっぱなし|connection|っぱなし takes V-masu stem.|n2_ppanashi
e31|インターネットに通じて、友達ができた。|に通じて|を通じて|particle|を通じて requires を.|n2_o_tooshite
e32|彼女は寂しいげな顔をしていた。|寂しいげな|寂しげな|connection|げ attaches to the i-adjective stem.|n2_ge
e33|年齢を問なく、誰でも参加できます。|問なく|問わず|connection|を問わず is the fixed form.|n2_wo_towazu
e34|社長はもうお帰りしました。|お帰りしました|お帰りになりました|subject|Honorific for a superior requires お〜になる.|n2_o_ni_naru
e35|重そうですね。荷物は私がお持ちになります。|お持ちになります|お持ちします|subject|Own action requires humble お〜する.|n2_o_suru
e36|先生がご自分で資料を作らせていただきました。|作らせていただきました|お作りになりました|subject|させていただく is for the speaker; the teacher needs honorific.|n2_sasete_itadaku
e37|人口の増加を伴って、住宅不足が深刻になった。|増加を伴って|増加に伴って|particle|に伴って requires に.|n2_ni_tomonatte
e38|環境問題についてを調べました。|についてを|について|particle|について does not take を.|n3_nitsuite
e39|あんなに練習したのだから、負けるわけがある。|わけがある|わけがない|polarity|わけがない expresses impossibility.|n3_wake_ga_nai
e40|冬は風邪を引くがちだ。|引くがち|引きがち|connection|がち attaches to V-masu stem.|n3_gachi
```

### S7 VOCAB_WORD_FORMATION
```
affix|position|reading|meaning_en|attaches_to|ex1|ex2|ex3|confusable_affix|distinction|level
未|prefix|み|not yet|nouns and verbal nouns|未経験|未完成|未解決|不|未 is not yet (may still happen); 不 is simply not.|N3
不|prefix|ふ／ぶ|not, un-|nouns and na-adj stems|不可能|不自由|不注意|無|不 negates state or quality; 無 means lacking.|N3
無|prefix|む／ぶ|without, lacking|nouns|無責任|無関心|無意味|不|無 means nothing exists; 不 denies a quality.|N3
非|prefix|ひ|non-, un-|nouns|非常識|非公式|非常口|不|非 is a neutral not belonging to category.|N3
再|prefix|さい|again, re-|verbal nouns|再開|再利用|再提出|新|再 means a repeat of the same action.|N3
諸|prefix|しょ|various, many|nouns|諸問題|諸外国|諸般|各|諸 is a mixed variety; 各 is each one.|N2
各|prefix|かく|each, every|nouns|各国|各地|各自|諸|各 treats items separately.|N3
真|prefix|ま／しん|true, exactly|nouns|真夏|真正面|真上|純|真 intensifies position or time.|N3
高|prefix|こう|high|nouns|高収入|高性能|高学歴|低|高 means a high degree.|N3
低|prefix|てい|low|nouns|低価格|低収入|低温|高|低 means a low degree.|N3
超|prefix|ちょう|super, ultra|nouns and adjectives|超満員|超高層|超過密|大|超 is stronger than 大 and trendy.|N2
反|prefix|はん|anti-, counter-|nouns|反対|反作用|反社会的|非|反 is against; 非 is not.|N3
副|prefix|ふく|vice, secondary|nouns|副社長|副作用|副産物|準|副 is deputy or side.|N3
前|prefix|ぜん|former, previous|nouns|前首相|前年度|前社長|元|前 is the immediate predecessor.|N3
元|prefix|もと／げん|former, ex-|nouns|元社員|元首相|元日|前|元 is any past holder.|N3
現|prefix|げん|current, present|nouns|現社長|現住所|現段階|旧|現 means present at the time of speaking.|N2
新|prefix|しん|new|nouns|新製品|新入生|新学期|旧|新 opposes 旧.|N3
旧|prefix|きゅう|old, former|nouns|旧友|旧制度|旧式|新|旧 is superseded.|N2
全|prefix|ぜん|whole, all|nouns|全国|全世界|全員|総|全 is whole; 総 is total.|N3
半|prefix|はん|half|nouns and counters|半年|半額|半分|準|半 is exactly half.|N4
最|prefix|さい|most, -est|adjectives and nouns|最新|最大|最高|総|最 means the extreme.|N3
総|prefix|そう|total, overall|nouns|総人口|総理|総合|全|総 sums up the whole.|N2
準|prefix|じゅん|semi-, quasi-|nouns|準優勝|準備|準決勝|副|準 means next to.|N2
初|prefix|しょ／はつ|first|nouns|初対面|初恋|初日|新|初 is first time.|N3
〜化|suffix|か|-ization, becoming|nouns and na-adj stems|温暖化|機械化|自動化|〜的|化 shows a change of state.|N3
〜性|suffix|せい|nature, -ity|nouns and na-adj stems|安全性|可能性|積極性|〜的|性 forms an abstract noun.|N3
〜的|suffix|てき|-ic, -al, like|nouns|積極的|具体的|一般的|〜性|的 forms a na-adjective.|N3
〜感|suffix|かん|feeling of|nouns and adj stems|安心感|責任感|満足感|〜性|感 is a subjective feeling.|N3
〜風|suffix|ふう|style, like|nouns|和風|洋風|現代風|〜式|風 is resemblance or fashion.|N3
〜式|suffix|しき|style, system, ceremony|nouns|和式|日本式|入学式|〜風|式 is a formal system or ceremony.|N3
〜流|suffix|りゅう|school, style|nouns|自己流|日本流|アメリカ流|〜風|流 is a way or school of doing.|N2
〜付き|suffix|つき|with, attached|nouns|保証付き|家具付き|条件付き|〜済み|付き means includes.|N2
〜済み|suffix|ずみ|already done|nouns|支払い済み|確認済み|予約済み|〜明け|済み means completed.|N2
〜明け|suffix|あけ|after the end of|nouns|連休明け|梅雨明け|夜明け|〜済み|明け marks the period after ending.|N2
〜離れ|suffix|ばなれ|moving away from|nouns|子離れ|親離れ|活字離れ|〜外|離れ is declining interest.|N2
〜づらい|suffix|づらい|hard to|V-masu stem|言いづらい|読みづらい|歩きづらい|〜にくい|づらい is emotional or physical difficulty.|N3
〜にくい|suffix|にくい|hard to|V-masu stem|食べにくい|わかりにくい|使いにくい|〜づらい|にくい is a general difficulty.|N4
〜やすい|suffix|やすい|easy to|V-masu stem|わかりやすい|使いやすい|壊れやすい|〜がち|やすい is ease; がち is habitual.|N4
〜がち|suffix|がち|tends to|V-masu stem and nouns|忘れがち|病気がち|遅れがち|〜気味|がち is repeated tendency.|N3
〜っぽい|suffix|っぽい|-ish, tends to|nouns and V-masu stem|子供っぽい|飽きっぽい|水っぽい|〜らしい|っぽい has a negative tone.|N3
〜気味|suffix|ぎみ|slightly, a touch of|nouns and V-masu stem|風邪気味|疲れ気味|太り気味|〜がち|気味 is a slight sign now.|N2
〜外|suffix|がい／そと|outside, beyond|nouns|圏外|予想外|時間外|〜内|外 is outside a range.|N3
〜内|suffix|ない|within|nouns|範囲内|期間内|社内|〜外|内 is inside a range.|N3
〜中|suffix|ちゅう|during, in the middle|nouns and verbal nouns|会議中|勉強中|営業中|〜中(じゅう)|ちゅう is at some time within.|N4
〜中|suffix|じゅう|throughout, all over|nouns of time or place|一日中|世界中|一年中|〜中(ちゅう)|じゅう means the whole of.|N4
〜家|suffix|か|specialist, -ist|nouns|専門家|音楽家|小説家|〜者|家 is a profession with expertise.|N3
〜者|suffix|しゃ|person who|nouns and verbs|参加者|経験者|研究者|〜家|者 is a general person.|N3
〜界|suffix|かい|world of|nouns|業界|芸能界|政界|〜圏|界 is a field or sphere.|N2
〜力|suffix|りょく／りき|power, ability|nouns|影響力|集中力|説得力|〜性|力 is an ability or strength.|N3
〜率|suffix|りつ|rate, ratio|nouns|合格率|成功率|失業率|〜比|率 is a percentage rate.|N3
〜費|suffix|ひ|cost, expense|nouns|交通費|食費|教育費|〜代|費 is a budget or expense category.|N3
〜代|suffix|だい|charge, fee for|nouns|電気代|食事代|家賃代|〜料|代 is payment for goods or services.|N3
〜料|suffix|りょう|fee, charge|nouns|入場料|授業料|手数料|〜代|料 is a fee for a service.|N3
〜賃|suffix|ちん|rent, fare, wage|nouns|家賃|運賃|電車賃|〜料|賃 is a payment for use of something.|N2
〜金|suffix|きん|money, funds|nouns|保証金|奨学金|賞金|〜費|金 is a sum of money.|N3
〜際|suffix|さい|time of, on the occasion of|V-dict and N+の|入国の際|使用の際|帰国の際|〜時|際 is formal occasion.|N3
〜上|suffix|じょう|from the standpoint of|nouns|教育上|仕事上|健康上|〜下|上 shows a perspective or aspect.|N2
〜下|suffix|か|under, in the state of|nouns|影響下|管理下|支配下|〜上|下 shows being under conditions.|N2
〜以内|suffix|いない|within|numbers|一週間以内|三日以内|百円以内|〜以下|以内 includes the limit within a range.|N4
〜以外|suffix|いがい|except, other than|nouns|それ以外|日本以外|私以外|〜以上|以外 means other than.|N4
〜以上|suffix|いじょう|more than, at least|numbers|十八歳以上|五人以上|予想以上|〜以下|以上 includes the number.|N4
〜以下|suffix|いか|less than|numbers|十八歳以下|平均以下|五人以下|〜未満|以下 includes the number.|N4
〜未満|suffix|みまん|less than (excluded)|numbers|十八歳未満|百円未満|五人未満|〜以下|未満 excludes the number.|N3
〜部|suffix|ぶ|department, club, part|nouns|営業部|野球部|一部|〜課|部 is bigger than 課.|N4
〜課|suffix|か|section|nouns|人事課|総務課|営業課|〜部|課 is smaller than 部.|N3
〜員|suffix|いん|member, staff|nouns|会社員|店員|委員|〜者|員 is a member of an organization.|N4
〜長|suffix|ちょう|head of|nouns|部長|社長|校長|〜主|長 is leader of an organization.|N4
〜局|suffix|きょく|bureau, office|nouns|放送局|郵便局|薬局|〜所|局 is a bureau or station.|N3
〜所|suffix|しょ／じょ|place, office|nouns|事務所|研究所|発電所|〜局|所 is a place for work.|N3
〜化する|suffix|かする|become -ized|nouns|悪化する|高齢化する|表面化する|〜的|化する makes verbs of change.|N3
〜ぶり|suffix|ぶり|manner or after a period|nouns and times|久しぶり|三年ぶり|仕事ぶり|〜っぽい|ぶり is manner or interval.|N3
〜め|suffix|め|rather, somewhat|adjective stems|多め|長め|早め|〜気味|め is a slightly adjusted degree.|N2
〜さ|suffix|さ|nominalizes adjectives|adj stems|高さ|重さ|大切さ|〜み|さ is measurable degree.|N4
〜み|suffix|み|feeling, nuance of adjective|adj stems|強み|甘み|悲しみ|〜さ|み is a subjective quality.|N3
〜だらけ|suffix|だらけ|full of, covered in|nouns|間違いだらけ|傷だらけ|ほこりだらけ|〜まみれ|だらけ is covered by many items.|N3
〜まみれ|suffix|まみれ|smeared with|nouns|泥まみれ|汗まみれ|血まみれ|〜だらけ|まみれ is smeared by a substance.|N2
〜ずくめ|suffix|ずくめ|nothing but|nouns|黒ずくめ|いいことずくめ|規則ずくめ|〜だらけ|ずくめ is uniform in good or color.|N2
〜がましい|suffix|がましい|annoyingly like|nouns|恩着せがましい|押しつけがましい|未練がましい|〜っぽい|がましい is annoyingly pushy.|N2
〜らしい|suffix|らしい|typical of, befitting|nouns|男らしい|学生らしい|春らしい|〜っぽい|らしい is positive typicality.|N3
〜向け|suffix|むけ|aimed at|nouns|子供向け|初心者向け|外国人向け|〜用|向け targets people; 用 targets use.|N3
〜用|suffix|よう|for use of|nouns|家庭用|女性用|業務用|〜向け|用 specifies use or purpose.|N3
〜がかった|suffix|がかった|tinged with|nouns|青みがかった|赤みがかった|芝居がかった|〜っぽい|がかった is tinged with color or style.|N2
〜通|suffix|つう|expert on|nouns|日本通|音楽通|事情通|〜家|通 is an informed enthusiast.|N2
〜沿い|suffix|ぞい|along|nouns|川沿い|道沿い|線路沿い|〜に沿って|沿い is a fixed noun suffix.|N2
〜足らず|suffix|たらず|just under|numbers|一年足らず|十人足らず|三日足らず|〜余り|足らず means falling short of.|N2
〜余り|suffix|あまり|a little over|numbers|十年余り|三百人余り|一時間余り|〜足らず|余り means a little over.|N2
〜がたい|suffix|がたい|hard to|V-masu stem|信じがたい|許しがたい|理解しがたい|〜にくい|がたい is hard emotionally or logically.|N2
〜かねる|suffix|かねる|unable to|V-masu stem|賛成しかねる|答えかねる|決めかねる|〜がたい|かねる is polite refusal.|N2
〜そこなう|suffix|そこなう|fail to do|V-masu stem|言いそこなう|食べそこなう|買いそこなう|〜きれない|そこなう is missed chance.|N2
〜きれない|suffix|きれない|cannot do completely|V-masu stem|食べきれない|数えきれない|信じきれない|〜つくす|きれない means unable to finish.|N3
〜つくす|suffix|つくす|do exhaustively|V-masu stem|食べつくす|使いつくす|調べつくす|〜きる|つくす means use up entirely.|N2
〜かけ|suffix|かけ|halfway through|V-masu stem|読みかけ|食べかけ|やりかけ|〜途中|かけ is left unfinished.|N3
〜直す|suffix|なおす|do again|V-masu stem|書き直す|やり直す|見直す|再〜|直す means redo to improve.|N4
〜合う|suffix|あう|mutually|V-masu stem|話し合う|助け合う|付き合う|〜あい|合う shows reciprocal action.|N3
〜出す|suffix|だす|begin suddenly|V-masu stem|泣き出す|走り出す|言い出す|〜始める|出す is sudden beginning.|N4
〜始める|suffix|はじめる|begin to|V-masu stem|書き始める|食べ始める|使い始める|〜出す|始める is neutral beginning.|N4
〜続ける|suffix|つづける|continue to|V-masu stem|歩き続ける|話し続ける|読み続ける|〜通す|続ける is continuing action.|N4
〜通す|suffix|とおす|do through to the end|V-masu stem|やり通す|読み通す|押し通す|〜続ける|通す stresses persistence to the end.|N2
```

### S8 HOMOPHONES_AND_LOOKALIKES
```
reading|word1|meaning1|word2|meaning2|word3|meaning3|example_jp_for_word1|level
あう|会う|meet a person|合う|match, fit|遭う|encounter bad event|駅で友達に会う|N4
あつい|暑い|hot weather|熱い|hot to the touch|厚い|thick|熱いお茶を飲む|N4
うつす|写す|copy, photograph|映す|project, reflect|移す|move, transfer|ノートを写す|N3
おかす|犯す|commit a crime|侵す|invade, violate|冒す|risk, brave|罪を犯す|N2
おさめる|収める|obtain, store|納める|pay, deliver|治める|govern, quell|成功を収める|N2
かえる|変える|change|替える|replace|換える|exchange|考えを変える|N3
きく|聞く|hear, ask|聴く|listen attentively|効く|be effective|先生に話を聞く|N4
こえる|超える|exceed a limit|越える|cross over|肥える|grow fertile or discerning|予想を超える|N3
さす|指す|point to|刺す|stab, sting|差す|shine, insert|方向を指す|N3
たつ|立つ|stand|建つ|be built|経つ|time passes|家が建つ|N3
つとめる|勤める|work for|努める|strive|務める|serve in a role|銀行に勤める|N3
とる|取る|take|撮る|photograph|採る|pick, adopt|資格を取る|N3
のぼる|上る|go up|登る|climb|昇る|rise|階段を上る|N3
はかる|図る|plan, attempt|測る|measure|計る|time, count|便宜を図る|N2
ひく|引く|pull|弾く|play a string instrument|轢く|run over|風邪を引く|N3
いがい|以外|other than|意外|unexpected|||彼以外は来た|N3
いし|意志|will|意思|intention|医師|doctor|強い意志を持つ|N2
いどう|移動|move|異動|personnel transfer|||席を移動する|N2
いじょう|以上|more than|異常|abnormal|||以上の通りです|N3
かいほう|解放|release|開放|open up|介抱|nursing care|人質を解放する|N2
かんしん|関心|interest|感心|admire|歓心|favor|環境に関心がある|N3
きかい|機械|machine|機会|opportunity|器械|instrument|機械を使う|N3
きじゅん|基準|standard|規準|norm|||基準を満たす|N2
きしょう|気象|weather|気性|temperament|起床|waking up|気象庁の予報|N2
こうえん|公園|park|講演|lecture|後援|sponsorship|公園を散歩する|N3
こうか|効果|effect|硬貨|coin|高価|expensive|効果が出る|N3
こうせい|公正|fair|構成|composition|厚生|welfare|公正な判断|N2
こうぎ|講義|lecture|抗議|protest|||講義を受ける|N3
しゅうかん|習慣|habit|週間|week-long period|週刊|weekly publication|習慣を変える|N3
しょうがい|障害|obstacle|生涯|lifetime|傷害|bodily injury|障害を乗り越える|N2
せいさん|生産|production|清算|settle accounts|精算|fare adjustment|車を生産する|N2
たいしょう|対象|target|対照|contrast|対称|symmetry|対象を決める|N2
どうし|動詞|verb|同志|comrade|同士|fellow, mutual|動詞を覚える|N2
ほしょう|保証|guarantee|保障|security|補償|compensation|品質を保証する|N2
しじ|指示|instruction|支持|support|師事|study under|指示に従う|N2
しこう|思考|thinking|志向|aspiration|嗜好|taste|思考力を高める|N2
かてい|家庭|home|過程|process|課程|course|家庭を持つ|N3
こうい|好意|goodwill|行為|act|厚意|kindness|好意を持つ|N2
さいかい|再会|reunion|再開|reopening|||友人と再会する|N3
かんしょう|観賞|admire for pleasure|鑑賞|appreciate art|干渉|interference|花を観賞する|N2
きょうい|脅威|threat|驚異|wonder|||脅威を感じる|N2
きょうそう|競争|competition|競走|race|協奏|concerto|競争に勝つ|N3
いこう|以降|after|意向|intention|移行|transition|三時以降に来る|N2
じてん|辞典|dictionary|事典|encyclopedia|字典|kanji dictionary|辞典を引く|N3
しんこう|進行|progress|信仰|faith|振興|promotion|工事が進行する|N2
そうたい|相対|relative|早退|leaving early|総体|the whole|相対的に見る|N2
しゅうりょう|終了|end|修了|course completion|||授業が終了する|N2
ようし|用紙|form paper|容姿|appearance|要旨|gist|用紙に記入する|N2
きかん|期間|period|機関|institution|器官|organ|期間を延ばす|N2
せんたく|洗濯|laundry|選択|choice|||服を洗濯する|N3
かくりつ|確率|probability|確立|establishment|||確率が高い|N2
かんこう|観光|sightseeing|慣行|custom|刊行|publication|観光に行く|N3
かいとう|回答|reply|解答|answer to problem|||質問に回答する|N3
しめい|氏名|full name|使命|mission|指名|nomination|氏名を書く|N2
しゅうせい|修正|correct|習性|habit of animal|||誤りを修正する|N2
しんちょう|身長|height|慎重|cautious|新調|newly made|身長を測る|N2
ふへん|不変|unchanging|普遍|universal|||不変の真理|N2
しかい|司会|master of ceremonies|視界|field of view|死界|dead zone|司会を務める|N2
とうじょう|登場|appear on stage|搭乗|boarding|||新人が登場する|N2
しゅし|趣旨|purpose|主旨|main point|||趣旨を説明する|N2
```

```
kanji_set|readings|meanings|memory_hook|common_word_each|level
積績責|積=セキ／つ-む,績=セキ,責=セキ／せ-める|積=pile up,績=achievement,責=blame|Thread 糸 gives results; 貝 money piles up.|積極,成績,責任|N3
険検験|険=ケン／けわ-しい,検=ケン,験=ケン／ゲン|険=steep,検=examine,験=test|阝 hill is steep; 木 wood to examine; 馬 horse test.|危険,検査,経験|N3
復複腹|復=フク,複=フク,腹=フク／はら|復=return,複=multiple,腹=belly|彳 road returns; 衣 clothing layers; 月 flesh belly.|往復,複雑,空腹|N3
構講購|構=コウ／かま-える,講=コウ,購=コウ|構=compose,講=lecture,購=purchase|木 builds structure; 言 speech lecture; 貝 money buys.|構造,講義,購入|N2
招紹昭|招=ショウ／まね-く,紹=ショウ,昭=ショウ|招=invite,紹=introduce,昭=bright|手 beckons; 糸 connects; 日 shines.|招待,紹介,昭和|N3
努怒奴|努=ド／つと-める,怒=ド／いか-る／おこ-る,奴=ド|努=strive,怒=anger,奴=fellow|力 effort; 心 anger; 女又 a fellow.|努力,怒り,奴隷|N3
経軽径|経=ケイ／へ-る,軽=ケイ／かる-い,径=ケイ|経=pass through,軽=light,径=diameter|糸 passes; 車 is light; 彳 path diameter.|経済,軽い,直径|N3
往住注|往=オウ,住=ジュウ／す-む,注=チュウ／そそ-ぐ|往=go,住=live,注=pour|彳 goes; 亻 person lives; 氵 water pours.|往復,住所,注意|N3
持待特|持=ジ／も-つ,待=タイ／ま-つ,特=トク|持=hold,待=wait,特=special|扌hand holds; 彳 walk waits; 牛 special.|持参,待機,特別|N4
校交効|校=コウ,交=コウ／まじ-わる,効=コウ／き-く|校=school,交=mix,効=effect|木 school; 亠 crossed legs; 力 effect.|学校,交通,効果|N3
清晴請精静|清=セイ／きよ-い,晴=セイ／は-れる,請=セイ／シン,精=セイ,静=セイ／しず-か|清=clean,晴=clear sky,請=request,精=refined,静=quiet|氵clean; 日 clear; 言 request; 米 refined; 争 calm.|清潔,晴天,申請,精神,静か|N3
側測則|側=ソク／がわ,測=ソク／はか-る,則=ソク|側=side,測=measure,則=rule|亻 side; 氵 measures water; 刂 rule.|側面,測定,規則|N3
副福富|副=フク,福=フク,富=フ／と-む|副=vice,福=fortune,富=wealth|刂 vice; 礻 fortune; 宀 rich house.|副社長,幸福,豊富|N3
河可何|河=カ／かわ,可=カ,何=カ／なに|河=river,可=possible,何=what|氵 river; 口 possible; 亻 what.|河川,可能,何時|N3
護獲穫|護=ゴ,獲=カク／え-る,穫=カク|護=protect,獲=catch,穫=harvest|言 protect; 犭 catches; 禾 grain harvest.|保護,獲得,収穫|N2
刻核該|刻=コク／きざ-む,核=カク,該=ガイ|刻=carve,核=nucleus,該=applicable|刂 carve; 木 core; 言 applicable.|時刻,核心,該当|N2
提堤題|提=テイ／さ-げる,堤=テイ／つつみ,題=ダイ|提=offer,堤=embankment,題=topic|扌 offers; 土 embankment; 頁 topic.|提案,堤防,問題|N2
築策|築=チク／きず-く,策=サク|築=build,策=plan|竹 over 木 builds; 竹 stick plan.|建築,政策|N2
態熊能|態=タイ,熊=ユウ／くま,能=ノウ|態=attitude,熊=bear,能=ability|心 attitude; 灬 bear; ム ability.|態度,熊,能力|N2
調周週|調=チョウ／しら-べる,周=シュウ／まわ-り,週=シュウ|調=investigate,周=circumference,週=week|言 investigate; 口 around; 辶 weekly walk.|調査,周囲,週末|N4
導道動|導=ドウ／みちび-く,道=ドウ／みち,動=ドウ／うご-く|導=guide,道=road,動=move|寸 guide; 辶 road; 力 moves.|指導,道路,運動|N3
張帳|張=チョウ／は-る,帳=チョウ|張=stretch,帳=ledger|弓 stretch; 巾 cloth notebook.|緊張,手帳|N3
派脈|派=ハ,脈=ミャク|派=faction,脈=pulse|氵 branch faction; 月 flesh pulse.|党派,脈拍|N2
輸輪輩|輸=ユ,輪=リン／わ,輩=ハイ|輸=transport,輪=wheel,輩=peer|車 transports; 車 wheel; 非 peers.|輸出,車輪,先輩|N3
宿縮|宿=シュク／やど,縮=シュク／ちぢ-む|宿=lodging,縮=shrink|宀 lodging; 糸 shrinks.|宿題,短縮|N2
抵低底|抵=テイ,低=テイ／ひく-い,底=テイ／そこ|抵=resist,低=low,底=bottom|扌 resists; 亻 low; 广 bottom.|抵抗,低下,海底|N2
描猫苗|描=ビョウ／えが-く,猫=ビョウ／ねこ,苗=ビョウ／なえ|描=draw,猫=cat,苗=seedling|扌 draws; 犭 cat; 艹 seedling.|描写,子猫,苗木|N2
洋様羊|洋=ヨウ,様=ヨウ／さま,羊=ヨウ／ひつじ|洋=ocean,様=manner,羊=sheep|氵 ocean; 木 manner; 羊 sheep.|洋服,様子,羊毛|N3
衛偉違|衛=エイ,偉=イ／えら-い,違=イ／ちが-う|衛=defend,偉=great,違=differ|行 guard; 亻 great person; 辶 mistake.|衛生,偉大,違反|N2
識織職|識=シキ,織=ショク／お-る,職=ショク|識=know,織=weave,職=occupation|言 knowledge; 糸 weave; 耳 job.|意識,組織,職業|N3
官館管|官=カン,館=カン／やかた,管=カン／くだ|官=official,館=building,管=pipe|宀 office; 食 lodge; 竹 pipe.|警官,図書館,管理|N3
慣貫|慣=カン／な-れる,貫=カン／つらぬ-く|慣=habituate,貫=pierce|心 habit; 貝 pierce.|習慣,貫通|N2
戻涙|戻=レイ／もど-る,涙=ルイ／なみだ|戻=return,涙=tear|戸 door returns; 氵 tear.|戻る,涙|N3
末未|末=マツ／すえ,未=ミ|末=end,未=not yet|Long top is end; short top is not yet.|週末,未来|N3
借惜|借=シャク／か-りる,惜=セキ／お-しい|借=borrow,惜=regret|亻 borrow; 忄 heart regret.|借金,惜別|N2
暖緩援|暖=ダン／あたた-かい,緩=カン／ゆる-い,援=エン|暖=warm,緩=loose,援=assist|日 warm; 糸 loose; 扌 helping.|暖房,緩和,援助|N2
憎増贈|憎=ゾウ／にく-い,増=ゾウ／ま-す,贈=ゾウ／おく-る|憎=hate,増=increase,贈=present|忄 hate; 土 increase; 貝 gift.|憎悪,増加,贈り物|N2
栄営|栄=エイ／さか-える,営=エイ／いとな-む|栄=prosper,営=manage|木 flourish; 呂 camp manages.|繁栄,経営|N2
悲非|悲=ヒ／かな-しい,非=ヒ|悲=sad,非=non-|心 sad; plain 非 is no.|悲劇,非常|N3
防妨坊|防=ボウ／ふせ-ぐ,妨=ボウ／さまた-げる,坊=ボウ|防=prevent,妨=hinder,坊=monk boy|阝 defends; 女 hinders; 土 boy.|予防,妨害,坊や|N2
紀記起|紀=キ,記=キ／しる-す,起=キ／お-きる|紀=chronicle,記=record,起=arise|糸 era; 言 record; 走 rise.|世紀,記録,起床|N3
暴爆|暴=ボウ／あば-れる,爆=バク|暴=violent,爆=explode|暴 means violent; 爆 adds 火 fire for explosion.|暴力,爆発|N2
貨貸資|貨=カ,貸=タイ／か-す,資=シ|貨=goods,貸=lend,資=resources|化 goods; 代 lend; 次 resources.|貨物,貸出,資料|N3
販飯板|販=ハン,飯=ハン／めし,板=ハン／いた|販=sell,飯=meal,板=board|貝 sells; 食 meal; 木 board.|販売,ご飯,看板|N3
採菜彩|採=サイ／と-る,菜=サイ／な,彩=サイ／いろど-る|採=pick,菜=greens,彩=color|扌 picks; 艹 vegetable; 彡 color.|採用,野菜,色彩|N2
倍培陪|倍=バイ,培=バイ／つちか-う,陪=バイ|倍=double,培=cultivate,陪=attend|亻 double; 土 cultivate; 阝 accompany.|倍率,栽培,陪審|N2
優憂|優=ユウ／すぐ-れる,憂=ユウ／うれ-える|優=superior,憂=worry|亻 superior person; 心 worry.|優秀,憂鬱|N2
到倒|到=トウ,倒=トウ／たお-れる|到=arrive,倒=collapse|至 arrive; 亻 person falls.|到着,倒産|N2
捕補浦|捕=ホ／と-らえる,補=ホ／おぎな-う,浦=ホ／うら|捕=catch,補=supplement,浦=bay|扌 catch; 衣 patch; 氵 bay.|逮捕,補足,浦|N2
証症政|証=ショウ,症=ショウ,政=セイ／まつりごと|証=proof,症=symptom,政=politics|言 proof; 疒 illness; 攵 government.|証明,症状,政治|N3
永泳|永=エイ／なが-い,泳=エイ／およ-ぐ|永=eternal,泳=swim|Plain 永 eternal; 氵 water swim.|永遠,水泳|N3
雇顧|雇=コ／やと-う,顧=コ／かえり-みる|雇=hire,顧=look back|戸 hire; 頁 head looks back.|解雇,顧客|N2
隠穏|隠=イン／かく-す,穏=オン／おだ-やか|隠=hide,穏=calm|阝 hidden; 禾 calm grain.|隠居,穏やか|N2
載栽|載=サイ／の-せる,栽=サイ|載=load,栽=plant|車 loads; 木 plant.|記載,栽培|N2
除徐叙|除=ジョ／のぞ-く,徐=ジョ／おもむろ,叙=ジョ|除=remove,徐=slowly,叙=narrate|阝 remove; 彳 slowly; 又 narrate.|除去,徐行,叙述|N2
賢堅|賢=ケン／かしこ-い,堅=ケン／かた-い|賢=wise,堅=firm|貝 wise; 土 firm.|賢明,堅実|N2
墓暮募|墓=ボ／はか,暮=ボ／く-れる,募=ボ／つの-る|墓=grave,暮=dusk,募=recruit|土 grave; 日 sunset; 力 recruit.|墓地,暮らし,募集|N2
悩脳|悩=ノウ／なや-む,脳=ノウ|悩=worry,脳=brain|忄 heart worry; 月 flesh brain.|悩み,頭脳|N2
縦従|縦=ジュウ／たて,従=ジュウ／したが-う|縦=vertical,従=obey|糸 vertical; 彳 follow.|縦横,従来|N2
状壮荘|状=ジョウ,壮=ソウ,荘=ソウ|状=condition,壮=grand,荘=villa|犬 state; 士 grand; 艹 villa.|状態,壮大,別荘|N2
```

### S9 KEIGO_TABLE
```
plain|sonkeigo|kenjougo|teineigo|common_trap|level
行く|いらっしゃる／おいでになる|参る／伺う|行きます|伺う takes a destination or person; never use いらっしゃる for self.|N4
来る|いらっしゃる／お見えになる／おいでになる|参る|来ます|参る is humble; 来られる is also honorific.|N4
いる|いらっしゃる／おいでになる|おる|います|おる is humble; do not use for superior's presence.|N4
する|なさる|いたす|します|いたす only for own action; なさる for others.|N4
言う|おっしゃる|申す／申し上げる|言います|申す is plain humble; 申し上げる is toward superior.|N4
食べる|召し上がる|いただく|食べます|召し上がる never describes own eating.|N4
飲む|召し上がる|いただく|飲みます|Same as 食べる; いただく also means receive.|N4
見る|ご覧になる|拝見する|見ます|拝見する is own action only.|N4
聞く|お聞きになる|伺う／承る|聞きます|伺う for asking; 承る for receiving orders.|N4
知っている|ご存じだ|存じている／存じ上げる|知っています|存じ上げる for people; ご存じだ is others only.|N4
思う|お思いになる|存じる|思います|存じる is humble; 存じ上げる is for knowing people.|N4
会う|お会いになる|お目にかかる|会います|お目にかかる is for own meeting.|N4
あげる|お与えになる|差し上げる|あげます|差し上げる is for own action; avoid with ている.|N4
もらう|お受け取りになる|いただく／頂戴する|もらいます|いただく is humble for receiving; くださる is for giver.|N4
くれる|くださる|なし|くれます|くださる for others giving to me; no humble form.|N4
着る|お召しになる|なし|着ます|お召しになる is for others; own wearing stays 着る.|N3
寝る|お休みになる|休ませていただく|寝ます|お休みになる is for others only.|N3
持つ|お持ちになる|お持ちする|持ちます|お持ちする is for carrying for superior.|N3
訪ねる|お訪ねになる|伺う|訪ねます|伺う is humble visit; 参る also used.|N3
見せる|お見せになる|お目にかける／ご覧に入れる|見せます|お目にかける is only for own showing.|N3
借りる|お借りになる|拝借する|借ります|拝借する is for own action only.|N3
わかる|おわかりになる|承知する／かしこまる|わかります|承知いたしました is standard; 了解 is too casual.|N3
尋ねる|お尋ねになる|お尋ねする／伺う|尋ねます|伺う means both ask and visit.|N3
引き受ける|お引き受けになる|承る|引き受けます|承る is also receiving or hearing an order.|N2
教える|お教えになる|お教えする／ご教示する|教えます|お教えする is own action to superior.|N3
読む|お読みになる|拝読する|読みます|拝読 is for own reading.|N3
送る|お送りになる|お送りする|送ります|お送りする is own action; 送られる also honorific.|N3
帰る|お帰りになる|失礼する／おいとまする|帰ります|おいとまする is for leaving someone's home.|N3
座る|おかけになる|座らせていただく|座ります|おかけください is the usual request.|N3
気に入る|お気に召す|なし|気に入ります|お気に召す is only for others.|N2
買う|お買いになる|なし|買います|Own purchase stays 買う; avoid お買いする.|N3
待つ|お待ちになる|お待ちする|待ちます|お待ちください is the common request.|N4
話す|お話しになる|お話しする／申し上げる|話します|お話しする is own action to superior.|N4
死ぬ|お亡くなりになる|なし|亡くなります|亡くなる; avoid 死ぬ with superiors.|N3
手伝う|お手伝いになる|お手伝いする|手伝います|お手伝いする is own action; use ご協力 for others.|N3

pattern|type|connection|example_jp|example_en
お〜になる|sonkeigo|お+V-masu stem+になる|先生はもうお帰りになりました。|The teacher has already gone home.
ご〜になる|sonkeigo|ご+sino-Japanese verbal noun+になる|社長はご出席になります。|The president will attend.
お〜です|sonkeigo|お+V-masu stem+です|先生はお待ちです。|The teacher is waiting.
〜(ら)れる|sonkeigo|V-passive form|先生が来られました。|The teacher came.
お〜ください|sonkeigo request|お+V-masu stem+ください|こちらでお待ちください。|Please wait here.
ご〜ください|sonkeigo request|ご+verbal noun+ください|どうぞご利用ください。|Please use it.
お〜する|kenjougo|お+V-masu stem+する|荷物をお持ちします。|I will carry your luggage.
ご〜する|kenjougo|ご+verbal noun+する|ご案内します。|I will guide you.
お〜いたす|kenjougo|お+V-masu stem+いたす|資料をお送りいたします。|I will send the documents.
〜(さ)せていただく|kenjougo|V-causative+ていただく|明日は休ませていただきます。|I will take tomorrow off, with your permission.
〜ていただく|kenjougo|V-te+いただく|先生に教えていただきました。|The teacher taught me.
〜てくださる|sonkeigo|V-te+くださる|先生が説明してくださいました。|The teacher kindly explained.
〜ております|teineigo|V-te+おる+ます|ただいま準備しております。|We are preparing it now.
〜でございます|teineigo|N+でございます|こちらが資料でございます。|This is the document.
〜でいらっしゃる|sonkeigo|N+でいらっしゃる|田中様でいらっしゃいますか。|Are you Mr. Tanaka?
```

### S10 SPOKEN_FORMS
```
spoken|full_form|meaning_en|example_spoken|level
〜ちゃう|〜てしまう|end up or completely do|宿題を忘れちゃった。|N4
〜じゃう|〜でしまう|same as ちゃう after む・ぶ・ぬ|ジュースを飲んじゃった。|N4
〜ちゃった|〜てしまった|did by mistake or finished|財布を落としちゃった。|N4
〜とく|〜ておく|do in advance|予約しとくね。|N4
〜どく|〜でおく|do in advance after む・ぶ・ぬ|先に読んどくよ。|N4
〜てる|〜ている|ongoing or resulting state|今何してる？|N5
〜でる|〜でいる|ongoing after む・ぶ・ぬ|本を読んでる。|N5
〜てた|〜ていた|was doing|さっき寝てた。|N5
〜てく|〜ていく|go on doing|傘を持ってく。|N4
〜てって|〜ていって|take with|これ持ってって。|N4
〜なきゃ|〜なければ|have to|もう行かなきゃ。|N4
〜なくちゃ|〜なくては|have to|早く帰らなくちゃ。|N4
〜なきゃいけない|〜なければいけない|must|勉強しなきゃいけない。|N4
〜ちゃいけない|〜てはいけない|must not|ここで食べちゃいけない。|N4
〜ちゃだめ|〜てはだめ|must not|忘れちゃだめだよ。|N4
〜じゃ|〜では|so, in that case|それじゃ、行こう。|N5
〜じゃない？|〜ではないか|isn't it|いいんじゃない？|N4
〜って(引用)|〜と|quotation marker|行くって言った。|N4
〜って(話題)|〜は|topic marker|彼って優しいよね。|N3
〜って(伝聞)|〜そうだ|hearsay|明日は雨だって。|N3
〜っけ|〜だったか|recalling something|名前は何だっけ。|N3
〜じゃん|〜じゃないか|you know, obviously|いいじゃん。|N3
〜もん|〜ものだから|because, said childishly|眠いんだもん。|N3
〜んだ|〜のだ|explanation or emphasis|雨が降ってるんだ。|N4
〜の？|〜のですか|do you, question|どこ行くの？|N4
〜ん|〜の|contraction of の|知らないんだ。|N4
〜れる(ら抜き)|〜られる|can, potential without ら|もう食べれる？|N3
〜けど|〜が|but|行きたいけど、お金がない。|N4
〜とか|〜など|such as|映画とか見るよ。|N4
〜みたいな|〜のような|like, sort of|学生みたいな格好。|N4
〜っきゃない|〜しかない|no choice but|やるっきゃない。|N3
〜わけないじゃん|〜わけがないではないか|no way|そんなわけないじゃん。|N3
〜とこう|〜ておこう|let's do in advance|今のうちに寝とこう。|N3
〜ったら|〜と言ったら|insistence or exasperation|あなたったら、また忘れたの？|N3
〜ってば|〜と言っているのに|insistence|聞いてってば。|N3
〜なんか|〜など|things like, contempt|私なんかできない。|N3
〜っていうか|〜というか|rather, I mean|っていうか、違うよ。|N3
〜ってこと|〜ということ|means that|つまり、行くってこと？|N3
〜なんて|〜などと|such a thing as|嘘なんて言わない。|N3
〜てもらえない？|〜てもらえませんか|could you|ちょっと手伝ってもらえない？|N4
```

### S11 GRAMMAR_N4_N5_COMPACT
```
id|pattern|level|cluster|connection|meaning_en|formality|contrast_ids
n5_desu|〜です／〜だ|N5|other|N,na-adj,i-adj|is; am; are|2|
n5_masu|〜ます|N5|other|V-masu-stem|polite verb ending|3|n5_nai
n5_nai|〜ない|N5|other|V-nai|negative plain form|1|n5_masu
n5_ga_subj|〜が（主語）|N5|other|N|subject marker|2|n5_wa
n5_wa|〜は（主題）|N5|topic-regarding|N|topic marker|2|n5_ga_subj
n5_mo|〜も|N5|addition|N|also; too|2|n5_dake
n5_no|〜の|N5|other|N|possessive or modifier link|2|n5_ga_subj
n5_wo|〜を|N5|other|N|object marker|2|n5_ni
n5_ni|〜に|N5|time|N,number|at time; to; in|2|n5_de
n5_de|〜で|N5|other|N|at place; by means|2|n5_ni
n5_e|〜へ|N5|other|N|toward|2|n5_ni
n5_to|〜と|N5|addition|N|and; with|2|n5_ya
n5_ya|〜や|N5|example-listing|N|and (non-exhaustive)|2|n5_to
n5_kara|〜から／〜まで|N5|extent-limit|N|from; until|2|n4_made_ni
n5_ka|〜か|N5|other|plain-form|question marker|2|n5_ne_yo
n5_ne_yo|〜ね／〜よ|N5|other|plain-form|confirmation; assertion|1|n5_ka
n5_tai|〜たい|N5|intention-will|V-masu-stem|want to do|2|n4_tagaru
n5_mashou|〜ましょう／〜ませんか|N5|request-permission|V-masu-stem|let's; won't you|3|n4_you_vol
n5_te_iru|〜ている|N5|other|V-te|ongoing; resulting state|2|n4_te_aru
n5_te_kudasai|〜てください|N5|request-permission|V-te|please do|3|n4_naide_kudasai
n5_te_mo_ii|〜てもいい|N5|request-permission|V-te|may; it's OK to|2|n4_te_wa_ikenai
n5_te_wa_ikenai|〜てはいけない|N5|request-permission|V-te|must not|2|n4_naide_kudasai
n5_naide_kudasai|〜ないでください|N5|request-permission|V-nai|please don't|3|n5_te_kudasai
n5_te_kara|〜てから|N5|time|V-te|after doing|2|n5_ato_de
n5_mae_ni|〜前に|N5|time|V-dict,N+の|before|2|n5_ato_de
n5_ato_de|〜後で|N5|time|V-ta,N+の|after|2|n5_te_kara
n5_toki|〜とき|N5|time|V-plain,N+の|when|2|n4_aida_ni
n5_nagara|〜ながら|N5|time|V-masu-stem|while doing|2|n4_aida_ni
n5_tari_tari|〜たり〜たり|N5|example-listing|V-ta|do things like A and B|2|n5_te_kara
n5_koto_ga_aru|〜たことがある|N5|other|V-ta|have done before|2|n4_koto_ga_dekiru
n5_hou_ga_ii|〜たほうがいい|N5|request-permission|V-ta,V-nai|had better|2|n4_nakereba_naranai
n5_yori|〜より|N5|comparison|N|than|2|n5_hou_ga
n5_hou_ga|〜のほうが|N5|comparison|N,plain-form|is more…|2|n5_yori
n5_ichiban|〜で一番|N5|comparison|N|the most among|2|n5_hou_ga
n5_ga_hoshii|〜がほしい|N5|intention-will|N|want (thing)|2|n5_tai
n5_sugiru|〜すぎる|N5|extent-limit|V-masu-stem,i-adj-stem,na-adj|too much; excessively|2|n4_sugiru
n5_yasui|〜やすい／〜にくい|N5|extent-limit|V-masu-stem|easy to; hard to|2|n3_zurai
n5_ni_naru|〜になる／〜くなる|N5|tendency-change|N,na-adj,i-adj-ku|become|2|n5_ni_suru
n5_ni_suru|〜にする／〜くする|N5|intention-will|N,i-adj-ku|decide on; make into|2|n5_ni_naru
n5_dake|〜だけ|N5|extent-limit|N,V-dict|only; just|2|n2_nomi
n5_shika_nai|〜しか〜ない|N5|extent-limit|N,number|only; nothing but|2|n5_dake
n5_to_omou|〜と思う|N5|possibility-judgment|plain-form|I think|2|n4_darou
n5_deshou|〜でしょう|N5|conjecture-hearsay|plain-form|probably; right?|3|n4_darou
n5_ga_but|〜が／〜けど|N5|contrast|plain-form|but|2|n4_noni
n5_kara_reason|〜から（理由）|N5|cause|plain-form|because|2|n4_node
n5_agemasu|〜あげる／〜もらう／〜くれる|N5|giving-receiving|N|give; receive; be given|2|n4_te_ageru
n5_nakereba|〜なければならない|N5|obligation|V-nai|must|2|n4_nakereba_naranai
n4_aida_ni|〜間に|N4|time|V-dict,V-te,N+の|during; while|2|n3_uchi_ni,n3_saichuu_ni
n4_te_kara|〜てから|N4|time|V-te|after; since|2|n2_te_irai
n4_mae_ni|〜前に|N4|time|V-dict,N+の|before|2|n3_nai_uchi_ni
n4_nagara|〜ながら|N4|time|V-masu-stem|while doing|2|n2_nagara_mo
n4_tara_1|〜たら|N4|condition|V-ta,i-adj,na-adj,N|if; when|2|n4_ba,n4_nara
n4_ba|〜ば|N4|condition|V-ba|if|2|n4_tara_1
n4_nara|〜なら|N4|condition|plain-form|if it is the case that|2|n4_tara_1
n4_to|〜と（条件）|N4|condition|V-dict|if; whenever|2|n4_tara_1
n4_temo|〜ても|N4|concession|V-te,i-adj-ku,na-adj,N|even if|2|n3_tatoe_temo
n4_noni|〜のに|N4|concession|plain-form(na-adj/N+な)|although; despite|2|n3_kuse_ni
n4_node|〜ので|N4|cause|plain-form(na-adj/N+な)|because|2|n4_kara,n2_mono_dakara
n4_kara|〜から（理由）|N4|cause|plain-form|because|2|n4_node
n4_tame_ni|〜ために|N4|purpose|V-dict,N+の|in order to; because of|2|n4_you_ni_purpose
n4_you_ni_purpose|〜ように（目的）|N4|purpose|V-dict,V-nai,V-potential|so that|2|n4_tame_ni
n4_koto_ni_suru|〜ことにする|N4|intention-will|V-dict,V-nai|decide to|2|n4_koto_ni_naru
n4_koto_ni_naru|〜ことになる|N4|result|V-dict,V-nai|it has been decided|2|n4_koto_ni_suru
n4_you_ni_suru|〜ようにする|N4|intention-will|V-dict,V-nai|make an effort to|2|n4_you_ni_naru
n4_you_ni_naru|〜ようになる|N4|tendency-change|V-dict,V-potential|come to; become able to|2|n4_you_ni_suru
n4_koto_ga_dekiru|〜ことができる|N4|possibility-judgment|V-dict|can do|2|n5_koto_ga_aru
n4_potential|〜(ら)れる（可能）|N4|possibility-judgment|V-potential|potential form|2|n4_koto_ga_dekiru
n4_souda_1|〜そうだ（様態）|N4|appearance|V-masu-stem,i-adj-stem,na-adj|looks like|2|n4_souda_2,n4_you_da
n4_souda_2|〜そうだ（伝聞）|N4|conjecture-hearsay|plain-form|I heard that|2|n4_souda_1,n3_rashii
n4_you_da|〜ようだ／〜みたいだ|N4|appearance|plain-form(na-adj/N+な)|seems; looks like|2|n3_rashii
n4_hazu|〜はずだ|N4|possibility-judgment|plain-form(na-adj/N+な)|should be; expected|2|n3_wake_da
n4_kamoshirenai|〜かもしれない|N4|possibility-judgment|plain-form|might|2|n3_ni_chigai_nai
n4_darou|〜だろう|N4|conjecture-hearsay|plain-form|probably|2|n5_deshou
n4_deshouka|〜でしょうか|N4|other|plain-form|polite question|3|n5_deshou
n4_tsumori|〜つもり|N4|intention-will|V-dict,V-nai|intend to|2|n4_nai_tsumori
n4_nai_tsumori|〜ないつもり|N4|intention-will|V-nai|intend not to|2|n2_mai_1
n4_yotei|〜予定|N4|intention-will|V-dict,N+の|plan to|3|n4_tsumori
n4_te_ageru|〜てあげる|N4|giving-receiving|V-te|do for someone|2|n4_te_kureru
n4_te_kureru|〜てくれる|N4|giving-receiving|V-te|someone does for me|2|n4_te_ageru,n4_te_morau
n4_te_morau|〜てもらう|N4|giving-receiving|V-te|have someone do|2|n4_te_kureru
n4_te_itadaku|〜ていただく|N4|keigo|V-te|humble: receive favor|3|n4_te_morau
n4_passive|〜(ら)れる（受身）|N4|other|V-passive|passive|2|n4_causative
n4_causative|〜(さ)せる|N4|other|V-causative|causative|2|n4_passive
n4_te_aru|〜てある|N4|other|V-te|state resulting from action|2|n5_te_iru
n4_te_oku|〜ておく|N4|other|V-te|do in advance|2|n4_te_shimau
n4_te_shimau|〜てしまう|N4|other|V-te|complete; regret|2|n4_te_oku
n4_te_miru|〜てみる|N4|other|V-te|try doing|2|n2_te_miseru
n4_te_iku|〜ていく／〜てくる|N4|tendency-change|V-te|continue; come to|2|n2_tsutsu_aru
n4_te_iru|〜ている（進行）|N4|other|V-te|ongoing|2|n2_tsutsu_aru
n4_nakereba_naranai|〜なければならない|N4|obligation|V-nai|must|2|n3_beki
n4_nakute_mo_ii|〜なくてもいい|N4|request-permission|V-nai|don't have to|2|n3_koto_wa_nai
n4_hou_ga_ii|〜ほうがいい|N4|request-permission|V-dict,V-ta,V-nai|had better|2|n3_koto_da
n4_nasai|〜なさい|N4|request-permission|V-masu-stem|command: do|2|n5_te_kudasai
n4_te_hoshii|〜てほしい|N4|request-permission|V-te|want you to do|2|n5_tai
n4_tagaru|〜たがる|N4|intention-will|V-masu-stem|third person wants|2|n5_tai
n4_garu|〜がる|N4|appearance|i-adj-stem,na-adj|third person shows feeling|2|n2_ge
n4_sugiru|〜すぎる|N4|extent-limit|V-masu-stem,i-adj-stem,na-adj|too much|2|n5_sugiru
n4_hajimeru|〜始める／〜終わる／〜続ける|N4|time|V-masu-stem|begin; finish; continue|2|n3_kake
n4_made_ni|〜までに|N4|time|N,V-dict|by (deadline)|2|n5_kara
n4_ka_dou_ka|〜かどうか|N4|other|plain-form|whether or not|2|n2_ka_ina_ka
n4_to_iu|〜という|N4|topic-regarding|plain-form,N|called; that says|2|n3_toiu_noha
n4_tokoro_da|〜ところだ|N4|time|V-dict,V-te,V-ta|about to; in the middle; just done|2|n3_tokoro_datta
n4_bakari|〜たばかり|N4|time|V-ta|just did|2|n3_tokoro_datta
n4_nado|〜など／〜なんか|N4|example-listing|N|such as|2|n2_to_itta
n4_tara_dou|〜たらどう|N4|request-permission|V-ta|how about doing|2|n4_hou_ga_ii
n4_naide|〜ないで|N4|other|V-nai|without doing|2|n3_zu_ni
n4_naide_kudasai|〜ないでください|N4|request-permission|V-nai|please don't|3|n5_naide_kudasai
n4_te_wa_ikenai|〜てはいけない|N4|request-permission|V-te|must not|2|n5_te_wa_ikenai
n4_you_vol|〜(よ)う（意志）|N4|intention-will|V-vol|let's; will|2|n5_mashou
n4_sou_na|〜なさそう|N4|appearance|i-adj-stem,na-adj|doesn't look|2|n4_souda_1
n4_rashii|〜らしい（推量）|N4|conjecture-hearsay|plain-form|apparently|2|n3_rashii
```

### S12 DATA_SOURCES
```
dataset|url|format|license|level_field_name|approx_count|notes
Kanji with new JLPT levels N5-N1 (davidluzgouveia/kanji-data)|https://raw.githubusercontent.com/davidluzgouveia/kanji-data/master/kanji.json|JSON|MIT|jlpt_new|2211 kanji with new level (N5 79,N4 166,N3 367,N2 367,N1 1232)|Verified HTTP 200; jlpt_old field also present; 13108 kanji in file
Kanji N5-N1 CSV (OpenJLPT)|https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/csv/kanji-n5.csv,https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/csv/kanji-n4.csv,https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/csv/kanji-n3.csv,https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/csv/kanji-n2.csv,https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/csv/kanji-n1.csv|CSV|CC BY-SA 4.0|level|2383 kanji (N2 file 398 rows)|One file per level; verified HTTP 200
Vocabulary N5-N1 Tanos/Waller-based (yomitan-jlpt-vocab)|https://raw.githubusercontent.com/stephenmk/yomitan-jlpt-vocab/main/original_data/n5.csv,https://raw.githubusercontent.com/stephenmk/yomitan-jlpt-vocab/main/original_data/n4.csv,https://raw.githubusercontent.com/stephenmk/yomitan-jlpt-vocab/main/original_data/n3.csv,https://raw.githubusercontent.com/stephenmk/yomitan-jlpt-vocab/main/original_data/n2.csv,https://raw.githubusercontent.com/stephenmk/yomitan-jlpt-vocab/main/original_data/n1.csv|CSV|CC-BY-SA-4.0|none (level = file name n1-n5)|8298 lines (n1 3428,n2 1813,n3 1731,n4 641,n5 685)|Columns jmdict_seq,kana,kanji,waller_definition; line counts include header
Vocabulary N5-N1 Anki deck source (open-anki-jlpt-decks)|https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/n5.csv,https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/n4.csv,https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/n3.csv,https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/n2.csv,https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/n1.csv|CSV|MIT|tags (JLPT_N5 to JLPT_N1)|8133 lines (n1 2699,n2 1907,n3 2141,n4 668,n5 718)|Tanos-derived lists with examples; line counts include header
Vocabulary N5-N1 CSV (OpenJLPT)|https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/csv/vocab-n5.csv,https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/csv/vocab-n4.csv,https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/csv/vocab-n3.csv,https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/csv/vocab-n2.csv,https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/csv/vocab-n1.csv|CSV|CC BY-SA 4.0|level|7811 words (N2 1779)|One file per level; verified HTTP 200
N2 grammar list (OpenJLPT)|https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/csv/grammar-n2.csv|CSV|CC BY-SA 4.0|level|123 N2 rows (526 across N5-N1)|Same folder has grammar-n1,n3,n4,n5 .csv; not exhaustive
Bunpro grammar point titles by lesson (fasiha)|https://raw.githubusercontent.com/fasiha/obsidian-japanese-quizzer/main/grammar/grammar-bunpro.tsv|TSV|not stated; check repo|option (for example N3 Lesson 1)|about 965 lines|Titles only; useful as N2/N3 coverage checklist
Gokan grammar dataset|https://github.com/gokan-dev/gokan-dataset|repository (data folder)|CC BY-SA 4.0|level|about 760 grammar points|Repository page; raw file path inside data folder not verified
```


<!-- SUPPLEMENT 2026-12-05: patterns missing from the original dataset, cross-checked against the OpenJLPT N3/N2 grammar CSVs and the JLPT Sensei N3/N2 lists. -->

### S3 GRAMMAR_N3
```
id|pattern|variants|level|cluster|subcluster|meaning_en|connection|particles_in_pattern|formality|spoken_only|polarity|main_clause|subject|tense_note|contrast_ids|nuance|example_jp|answer|example_en|trap
n3_mono_dewa_nai|〜ものではない|もんじゃない|N3|obligation|social-norm|one shouldn't (common-sense rule)|V-dict|もの|3|N|-|any|any|General rule, not one event|n3_mono_da,n3_koto_da,n3_koto_wa_nai|States a common-sense rule against a behavior, often said by elders: 人の悪口を言うものではない.|人の手紙を勝手に読む＿＿＿。|ものではない|You shouldn't read other people's letters without asking.|ものだ is the positive norm; fails because the sentence forbids the act.
n3_mon|〜もの／〜もん（言い訳）|もん,んだもん,だって〜もん|N3|cause|excuse|because (casual, pouting excuse)|plain-form|もの|1|Y|0|any|any|Sentence-final, after the reason|n2_mono_dakara,n3_shi,n3_mono_da|Childish or emotional self-justification at the end of a sentence: だって知らなかったんだもん.|「どうして食べないの？」「だって、まずいんだ＿＿＿。」|もん|"Why aren't you eating?" "Because it tastes bad!"|ものだから is a mid-sentence reason; fails because this ends the sentence as a pouting excuse.
n3_koto_rule|〜こと（指示・規則）|ないこと|N3|obligation|written-rule|must (written instruction or rule)|V-dict,V-nai|こと|4|N|0|any|any|Sentence-final on notices|n3_koto_da,n4_nasai,n3_mono_da|Ends written rules and instructions, impersonal: 提出期限を守ること／遅刻しないこと.|【注意】図書館の中では静かにする＿＿＿。|こと|[Notice] Keep quiet inside the library.|ことだ is spoken advice to a person; fails because a notice ends with bare こと.
n3_ni_yoru_to|〜によると／〜によれば|によれば|N3|conjecture-hearsay|information-source|according to (source of information)|N|に,よる,と|3|N|0|any|any|Sentence ends in そうだ／らしい|n3_niyotte,n3_nitotte,n3_toiu_koto_da|Names where information came from; the sentence usually ends in そうだ／らしい／ということだ: 天気予報によると雨だそうだ.|天気予報＿＿＿、明日は雪が降るそうだ。|によると|According to the forecast, it will snow tomorrow.|によって is means, cause or agent; fails because そうだ needs an information source.
n3_mo_ba_mo|〜も〜ば〜も|も〜なら〜も|N3|addition|both-and|both X and Y (adding similar points)|V-ba,i-adj-ba,na-adj+なら|も,ば,も|3|N|0|any|any|Both clauses point the same way|n3_shi,n2_bakari_ka,n3_dake_dewa_naku|Lists two traits in the same direction: 彼は歌も歌えればピアノも弾ける.|この部屋は駅に＿＿＿近けれ＿＿＿、家賃＿＿＿安い。|も…ば…も|This apartment is close to the station, and the rent is cheap too.|〜し needs the plain form (近いし); fails because 近けれ is the ば-stem.
n3_teki|〜的|的な,的に|N3|other|suffix-nature|-ic; -al; in terms of (makes a na-adj)|N|なし|3|N|0|any|any|的な + N, 的に + V/adj|n3_ppoi,n3_rashii,n3_mitai|Attaches to Sino-Japanese nouns: 経済的, 個人的に, 積極的な. Neutral, academic tone.|この計画は経済＿＿＿に無理がある。|的|This plan is economically unworkable.|っぽい is casual "-ish"; fails because 経済 needs the formal suffix 的.
n3_marude|まるで〜ようだ／まるで〜みたいだ|まるで〜ような,まるで〜ように|N3|appearance|as-if|just like; as if (it is not really)|plain-form(na-adj/N+な),N+の|まるで,よう|3|N|0|any|any|Counterfactual likeness|n2_ka_no_you_da,n3_rashii,n4_souda_1|Compares to something it is not; まるで strengthens ようだ: まるで夢のようだ.|今日は暖かくて、＿＿＿春の＿＿＿。|まるで…ようだ|It's so warm today, it's just like spring.|らしい means "typical of"; fails because まるで must pair with ようだ／みたいだ.
n3_ki_ga_suru|〜気がする|ような気がする|N3|conjecture-hearsay|vague-feeling|have a feeling that|plain-form(na-adj/N+な),N+の|が|2|N|0|any|any|Speaker's own impression|n3_rashii,n3_ni_chigai_nai,n4_kamoshirenai|Soft, intuitive impression without evidence: どこかで会ったような気がする.|この道は前にも通ったような＿＿＿。|気がする|I feel like I've walked this road before.|に違いない is strong certainty; fails because ような needs a noun like 気.
n3_tara_ta|〜たら〜た（発見）|と〜た|N3|time|discovery|when I did X, I found Y|V-ta|たら|2|N|0|fact_past,surprise|any|Main clause past, unexpected|n2_tokoro_ta,n4_ba,n4_nara|Discovery or unexpected result after an action: 窓を開けたら雪が降っていた.|朝起き＿＿＿、外が真っ白になってい＿＿＿。|たら…た|When I got up this morning, everything outside was white.|ば／なら are hypothetical; fails because the main clause is a past discovery.
n3_tatte|〜たって／〜だって|ったって,だって|N3|concession|even-if|even if (casual ても)|V-ta,i-adj-ku,N|たって|1|Y|0|any|any|Casual ても; だって after N|n3_toshite_mo,n3_nishitemo,n3_tokoro_datta|Spoken ても: いくら言ったって聞かない／高くたって買う.|いくら食べ＿＿＿、太らないんだって。|たって|Apparently no matter how much she eats, she doesn't gain weight.|としても follows the plain form (食べるとしても); fails after the stem 食べ.
n3_ba_ii|〜ばいい|たらいい,といい|N3|obligation|advice-should|should; all you need to do is|V-ba,i-adj-ba|ば|2|N|0|any|any|Often a question: どうすればいい？|n3_koto_da,n4_hou_ga_ii,n3_ba_yokatta|Suggests the simple way to do something: 分からなければ聞けばいい. As a question it asks for advice.|駅までどう行け＿＿＿いいですか。|ば|How should I get to the station?|ばよかった is past regret; fails because this asks for advice now.
n3_baai|〜場合(は)|場合には,場合も|N3|condition|case|in case of; if (a situation arises)|V-dict,V-ta,V-nai,i-adj,na-adj+な,N+の|は|4|N|0|any|any|Rules and manuals|n4_tara_1,n3_uchi_ni,n3_tokoro_ni|Formal condition for possible situations, typical of instructions: 火事の場合は／雨の場合は中止.|火事の＿＿＿は、エレベーターを使わないでください。|場合|In case of fire, do not use the elevator.|際 is for a specific planned occasion; 場合 is for situations that may or may not happen.
n3_to_iu_yori|〜というより|というよりむしろ|N3|comparison|rather-than|rather than X (more accurately Y)|plain-form,N|という,より|3|N|0|any|any|Relabels the same thing|n3_toiu_noha,n2_kurai_nara,n3_hodo_nai|Corrects a description to a more accurate one: 涼しいというより寒い.|今日は涼しい＿＿＿、寒いくらいだ。|というより|Today isn't so much cool as cold.|くらいなら compares two actions you might choose; fails because this redescribes one state.
n3_kke|〜っけ|だっけ,たっけ|N3|other|recall-check|was it…? (checking a memory)|plain-form,V-ta|っけ|1|Y|0|any|any|Often past: だっけ／たっけ|n3_shi,n3_mono_da,n3_rashii|Asks yourself or others to confirm something half-remembered: 会議は何時だっけ？|あの人の名前、何だった＿＿＿？|っけ|What was that person's name again?|らしい is a conjecture; fails because you are trying to recall something.
n3_masu_you_ni|〜ますように|ますように|N3|intention-will|wish|I hope; may it be so (a prayer)|V-masu-stem|ように|3|N|0|any|any|Sentence-final wish|n4_you_ni_purpose,n4_te_hoshii,n5_tai|A wish or prayer about things beyond your control: 合格できますように.|明日の試験に合格でき＿＿＿。|ますように|I hope I pass tomorrow's exam.|たい is your own desire to act; fails because a prayer uses ますように.
n3_muki_muke|〜向き／〜向け|向きだ,向けの,向けに|N3|standpoint-evaluation|suitable-for|suitable for (向き) ／ made for (向け)|N|なし|3|N|0|any|any|向け = intentionally designed|n3_nitotte,n3_toshite,n3_rashii|向け = made on purpose for a target: 子ども向けの番組. 向き = happens to suit: この山は初心者向きだ.|これは小学生＿＿＿に作られたやさしい辞書だ。|向け|This is an easy dictionary made for elementary school students.|にとって is a viewpoint; fails because 作られた needs a target (向けに).
n3_made_even|〜まで（極端）|までが,にまで|N3|emphasis|even-extreme|even (an extreme example added on)|N|まで|3|N|0|any|any|Surprising extreme case|n3_koso,n2_made_mo_nai,n3_dake_dewa_naku|Adds a surprising extreme on top of others: 子どもにまで笑われた.|親友に＿＿＿裏切られるなんて、思わなかった。|まで|I never thought even my best friend would betray me.|さえ is close but marks one minimal case; まで stresses going that far.
n3_nante|〜なんて|なんか,など|N3|standpoint-evaluation|surprise-disdain|things like; how (surprise, disdain, modesty)|plain-form,N|なんて|1|Y|0|emotion_eval|any|Followed by a reaction|n3_toka,n3_shi,n3_wake_da|Marks X as surprising, contemptible or modest: 彼が来るなんて驚いた／私なんてまだまだ.|あの真面目な彼がうそをつく＿＿＿、信じられない。|なんて|I can't believe that serious guy would lie.|とか lists vaguely; fails because the clause is followed by an emotional reaction.
n3_hodo_wa_nai|〜ほど〜はない|くらい〜はない|N3|comparison|nothing-as|nothing is as … as X (X is the most)|N,V-dict|ほど,は|3|N|0|any|any|Superlative through negation|n5_ichiban,n3_koso,n3_sae|Strong superlative: 母の料理ほどおいしいものはない. くらい also works.|健康＿＿＿大切なもの＿＿＿。|ほど…はない|Nothing is as important as health.|ほど〜ない compares two things; ほど〜はない denies that anything else matches.
n3_ageru|〜上げる|上がる|N3|result|complete|finish (do completely, with effort)|V-masu-stem|なし|3|N|0|any|any|Often past: 書き上げた|n3_kake,n3_au,n3_zurai|Brings work to a finished product: レポートを書き上げる, 育て上げる.|徹夜して、やっと論文を書き＿＿＿。|上げた|I stayed up all night and finally finished writing the thesis.|かける means half-done; fails because やっと signals completion.
n3_komu|〜込む|こむ|N3|other|into-deep|into; deeply (go in, keep at it)|V-masu-stem|なし|3|N|0|any|any|Lexical compound verbs|n3_kiru,n3_zurai,n3_au|Inward movement or deep, continued action: 飛び込む, 話し込む, 考え込む.|彼は何か悩みがあるのか、ずっと考え＿＿＿いる。|込んで|He has been lost in thought; maybe something is troubling him.|切る means "completely, to the end"; fails because this is being absorbed in thought.
n3_ni_nareru|〜に慣れる|に慣れている,のに慣れる|N3|tendency-change|get-used|get used to|N,V-dict|に|3|N|0|any|any|Verbs need の: 早起きするのに|n4_you_ni_naru,n5_ni_naru,n3_kiru|Adapting to something: 日本の生活に慣れた. Always に, never を.|日本に来て一年、やっと満員電車に＿＿＿。|慣れた|One year in Japan, and I've finally gotten used to packed trains.|ようになる needs a verb; fails because 満員電車に needs 慣れる.
n3_ni_wa_purpose|〜には（目的）|のには|N3|intention-will|purpose-requirement|in order to (what's needed for X)|V-dict,N|には|3|N|0|any|any|Main clause: 必要だ／かかる／便利だ|n4_you_ni_purpose,n4_to,n4_temo|States what a goal requires; the main clause is a requirement, not an action: 合格するには毎日の勉強が必要だ.|N2に合格する＿＿＿、どのくらい勉強が必要ですか。|には|How much study is needed to pass N2?|ために needs an action in the main clause; には pairs with 必要／かかる.
n3_wa_saitei|〜は（最低限）|少なくとも〜は|N3|extent-limit|at-least|at least (number + は)|number|は|3|N|0|any|any|Minimum estimate|n5_dake,n5_shika_nai,n3_sae|Number + は = at least that much: 一日三時間は勉強する.|この仕事を終わらせるには、少なくとも一週間＿＿＿かかる。|は|It will take at least a week to finish this job.|だけ means "only"; fails because 少なくとも signals a minimum.
n3_te_goran|〜てごらん|てごらんなさい|N3|request-permission|gentle-suggestion|try doing (to children or juniors)|V-te|なし|2|N|0|any|diff|To children and juniors|n4_te_miru,n4_nasai,n4_te_oku|Softer than てみなさい; parent to child: 食べてごらん.|（母が子どもに）おいしいから、一口食べて＿＿＿。|ごらん|(Mother to child) It's tasty, try a bite.|てください is a polite request; ごらん is a warm suggestion to a junior.
n3_te_sumu|〜て済む／〜で済む|で済む,だけで済む|N3|extent-limit|get-off-lightly|get by with just X; X is enough|V-te,N|で|3|N|0|fact_past|any|Often だけで済む|n2_zu_ni_sumu,n3_shika_nai,n4_te_shimau|The problem ends with only a small cost: 軽いけがで済んだ／謝って済む問題じゃない.|大きな事故だったが、軽いけが＿＿＿済んだ。|で|It was a big accident, but I got off with a minor injury.|ずに済む means "avoid doing"; this means "settle for a small cost".
n3_te_iru_baai|〜ている場合じゃない|ている場合ではない|N3|obligation|no-time-for|this is no time to be doing X|V-te|場合|2|N|-|any|any|Urgent situation|n2_dokoro_dewa_nai,n3_wake_ni_wa_ikanai,n3_te_shikata_ga_nai|Urges someone to stop X because something more urgent exists: 寝ている場合じゃない.|試験は明日だ。ゲームをして＿＿＿。|いる場合じゃない|The exam is tomorrow. This is no time to be playing games.|どころではない attaches to nouns or V-dict; fails after the te-form.
n3_te_mo_hajimaranai|〜ても始まらない|たって始まらない|N3|possibility-judgment|futile|it's no use doing X|V-te|も|2|N|-|any|any|The past is done; act instead|n3_koto_wa_nai,n3_te_hajimete,n3_tokoro_datta|Pointless to do X now: 今さら後悔しても始まらない.|今さら後悔して＿＿＿。次の試験で頑張ろう。|も始まらない|There's no use regretting it now. Let's do our best on the next exam.|ことはない means "no need"; fails after the te-form.
n3_te_mo_shikata_nai|〜てもしかたがない／〜てもしょうがない|てもしょうがない|N3|possibility-judgment|futile|it's pointless to; it can't be helped|V-te|も|2|N|-|any|any|With も = pointless|n3_te_shikata_ga_nai,n3_koto_wa_nai,n3_te_tamaranai|てもしかたがない (pointless) vs てしかたがない (extremely): 悩んでもしかたがない.|終わったことを悩んで＿＿＿よ。|もしかたがない|It's pointless to worry about what's over.|てしかたがない (no も) means "extremely"; fails because the meaning here is "pointless".
n3_te_mo_kamawanai|〜てもかまわない|ても構わない,でもかまいません|N3|request-permission|permission|it's okay if; I don't mind|V-te,N|も|3|N|0|any|any|A bit more formal than てもいい|n2_mo_kamawazu,n4_nakute_mo_ii,n3_te_hajimete|Permission or indifference: 少し遅れてもかまいません.|鉛筆で書いて＿＿＿。|もかまいません|You may write in pencil.|もかまわず means "without caring"; fails because this gives permission.
n3_to_ii|〜といい／〜たらいい（願望・助言）|といいね,といいですね|N3|intention-will|wish|I hope; it would be nice if; you should|V-dict,V-nai,i-adj|と|2|N|0|any|any|といいですね = I hope for you|n3_ba_ii,n3_masu_you_ni,n4_te_hoshii|Wish for a good outcome: 明日晴れるといいですね. Also advice: 薬を飲むといい.|明日は晴れる＿＿＿ですね。|といい|I hope it's sunny tomorrow.|ばいい needs the ば-form; fails after 晴れる.
n3_to_mieru|〜とみえる|とみえて,とみえ|N3|conjecture-hearsay|inference|it seems (judging from what is seen)|plain-form|と|4|N|0|any|third_person_only|Based on visible evidence|n2_tokoro_wo_miru_to,n3_rashii,n4_you_da|Inference from evidence, written in tone: 疲れているとみえて、すぐ寝てしまった.|弟はよほど疲れていた＿＿＿、帰るとすぐ寝てしまった。|とみえて|My brother must have been really tired; he fell asleep as soon as he got home.|ところを見ると puts the evidence first; fails because 疲れていた is the conclusion.
n3_tochuu_de|〜途中で／〜途中に|途中だ|N3|time|on-the-way|on the way; midway through|V-dict,N+の|で,に|3|N|0|any|any|Midway through a movement or activity|n3_saichuu_ni,n3_tokoro_ni,n3_te_hajimete|Halfway point: 会社へ行く途中で／話の途中で.|学校へ行く＿＿＿、財布を落としたことに気づいた。|途中で|On the way to school, I realized I'd dropped my wallet.|最中に is for activities in full swing; fails with 行く (movement).
n3_toosu|〜通す|通し|N3|result|do-through|keep doing to the end|V-masu-stem|なし|3|N|0|any|any|Persistence|n2_nuku,n3_kiru,n3_ageru|Keep doing without stopping: 最後まで走り通す／秘密を守り通す.|彼は最後までうそをつき＿＿＿。|通した|He kept up the lie to the very end.|抜く stresses enduring hardship; 通す stresses not changing course.
n3_totemo_nai|とても〜ない|とうてい〜ない|N3|possibility-judgment|impossibility|cannot possibly|V-nai|とても|3|N|-|any|any|Usually with a negative potential|n3_wake_ga_nai,n2_you_ga_nai,n3_betsu_ni|とても + negative potential = no way I can: こんな量はとても食べられない.|こんなに難しい問題は、私には＿＿＿解け＿＿＿。|とても…ない|I can't possibly solve such a hard problem.|決して is a strong "never" about will, not ability.
n3_tsumori_datta|〜つもりだった／〜たつもり|つもりで,たつもりで|N3|intention-will|unfulfilled-intent|meant to (but didn't); thought I had|V-dict,V-ta|つもり|2|N|0|any|same|Intention vs reality|n3_you_to_suru,n3_ba_yokatta,n3_ta_mono_da|Intended something but reality differed: 行くつもりだったが…／閉めたつもりだった. つもりで = with the intention of.|かぎを閉めた＿＿＿が、開いていた。|つもりだった|I thought I had locked it, but it was open.|ようとした needs the volitional form; fails after 閉めた.
n3_wa_betsu_to_shite|〜は別として|は別にして|N3|topic-regarding|set-aside|apart from; regardless of|N|は|3|N|0|any|any|Sets one factor aside|n2_wo_nozoite,n3_nitotte,n3_toshite|Excludes X from consideration: 値段は別として、品質はいい.|値段は＿＿＿、このカメラは性能がいい。|別として|Price aside, this camera performs well.|を除いて excludes members of a group; は別として sets a factor aside.
n3_de_yuumei|〜は〜で有名だ|として有名|N3|topic-regarding|famous-for|famous for|N|で|2|N|0|any|any|で = reason; として = role|n3_toshite,n3_niyotte,n3_nikanshite|で marks what something is famous for; として marks a role: 画家として有名.|京都＿＿＿お寺＿＿＿。|は…で有名だ|Kyoto is famous for its temples.|として means "as (a role)"; fails because temples are the reason, not Kyoto's role.
n3_you_ni_mieru|〜ように見える|ように見えた|N3|appearance|looks-like|looks like; appears to be|plain-form(na-adj/N+な),N+の|ように|3|N|0|any|any|Visual impression|n3_mitai,n3_ppoi,n4_souda_1|Visual appearance, possibly misleading: 怒っているように見える／動物の顔のように見える.|遠くから見ると、あの雲は動物の顔の＿＿＿。|ように見える|From far away, that cloud looks like an animal's face.|みたい attaches without の (顔みたい); fails after 顔の.
n3_you_to_shinai|〜ようとしない|ようともしない|N3|intention-will|refusal|won't even try; refuses to|V-vol|と|3|N|-|any|third_person_only|About someone else|n3_you_to_suru,n2_mai_1,n3_wake_ni_wa_ikanai|Someone else refuses to act: 息子は勉強しようとしない.|息子は何度言っても、部屋を片付けよう＿＿＿。|としない|No matter how many times I tell him, my son won't clean his room.|ようとする is trying; fails because 何度言っても signals refusal.
n3_zutsu|〜ずつ|少しずつ|N3|extent-limit|distributive|each; at a time|number|ずつ|2|N|0|any|any|Equal shares|n3_goto_ni,n3_okini,n3_darake|Distributes equal amounts: 一人二枚ずつ／少しずつ.|このクッキーは、一人二枚＿＿＿取ってください。|ずつ|Please take two cookies each.|ごとに means every interval; fails because this is equal shares.
n3_chuu|〜中（ちゅう／じゅう）|中に,中で|N3|time|during-throughout|during (ちゅう) ／ throughout (じゅう)|N|なし|3|N|0|any|any|ちゅう = ongoing; じゅう = whole span|n3_saichuu_ni,n4_aida_ni,n3_uchi_ni|会議中 (in progress) vs 一日中／世界中 (throughout).|ただいま会議＿＿＿ですので、後でお電話いたします。|中|He's in a meeting now, so we'll call you back later.|最中 needs の (会議の最中); fails directly after the noun.
n3_dake_extent|〜だけ（限度）|できるだけ,好きなだけ|N3|extent-limit|as-much-as|as much as (possible or wanted)|V-dict,V-potential,na-adj+な|だけ|2|N|0|will_ok|any|Full limit|n3_hodo,n3_kurai,n3_sae|だけ = up to the full limit: 食べたいだけ食べる／できるだけ早く.|遠慮しないで、好きな＿＿＿食べてください。|だけ|Don't hold back, eat as much as you like.|ほど is degree; fails because 好きな needs だけ (limit).
n3_ja_nai|〜じゃない（確認・非難）|じゃないか,じゃん,ではないか|N3|other|confirmation|isn't it? (seeking agreement or rebuking)|plain-form|なし|1|Y|0|any|any|Rising = confirm; falling = rebuke|n4_darou,n3_kke,n2_you_dewa_nai_ka|Rising tone seeks agreement: いいじゃない？ Falling tone blames: だから言ったじゃないか.|だから、傘を持って行けって言った＿＿＿か。|じゃない|See, I told you to take an umbrella, didn't I?|ようではないか means "let's"; fails because this rebukes about a past fact.
n3_ka_nanika|〜か何か|かなんか|N3|example-listing|vague-example|or something (like that)|N|か|2|N|0|any|any|One vague example|n5_ya,n3_sae,n3_koso|Vague alternative: コーヒーか何か飲みませんか.|のどが渇いたね。コーヒー＿＿＿飲まない？|か何か|I'm thirsty. Want to drink coffee or something?|や needs a second item; fails because only one example is given.
n3_kekka|〜結果|た結果,の結果|N3|result|result-of|as a result of|V-ta,N+の|なし|4|N|0|fact_past|any|Main clause past, formal|n3_tabi_ni,n3_ta_bakari,n3_te_hajimete|Neutral, formal result: 調査した結果、原因が分かった.|話し合った＿＿＿、計画を中止することになった。|結果|As a result of the discussion, we decided to cancel the plan.|あげく implies long trouble and a bad end; 末 implies long effort.
n3_nai_to|〜ないと（義務）|なきゃ,なくちゃ|N3|obligation|must-casual|must; have to (casual, cut short)|V-nai|と|1|Y|0|any|same|Sentence-final, rest omitted|n3_beki,n3_shika_nai,n3_zu_ni|Short for ないといけない: もう帰らないと.|あ、もう9時だ。早く帰ら＿＿＿。|ないと|Oh, it's 9 already. I have to get home.|べき needs the dictionary form; fails after 帰ら.
n3_kesshite|決して〜ない|けっして|N3|adverb|negative-polarity|never; by no means|V-nai|なし|3|N|-|any|any|Always with a negative or prohibition|n3_mettani,n3_totemo_nai,n3_betsu_ni|Strong denial or resolve: このご恩は決して忘れません.|このご恩は＿＿＿忘れ＿＿＿。|決して…ません|I will never forget this kindness.|めったに means "rarely"; fails because a promise needs "never".
n3_mettani|めったに〜ない|滅多に|N3|adverb|negative-polarity|rarely; hardly ever|V-nai|なし|3|N|0|any|any|Frequency, with a negative|n3_kesshite,n3_betsu_ni,n3_totemo_nai|Low frequency: 彼はめったに怒らない.|この地方では、雪は＿＿＿降ら＿＿＿。|めったに…ない|It rarely snows in this region.|決して is an absolute "never"; fails because this is about frequency.
n3_betsu_ni|別に〜ない|べつに|N3|adverb|negative-polarity|not particularly|V-nai|なし|1|N|0|any|any|Alone 「別に。」 sounds cold|n3_kesshite,n3_totemo_nai,n3_masaka|Mild denial: 別に問題ない.|「何か困っていることある？」「いや、＿＿＿困ってい＿＿＿よ。」|別に…ない|"Anything bothering you?" "No, not really."|決して is strong; fails in a casual, mild denial.
n3_nakanaka|なかなか〜ない|なかなか|N3|adverb|negative-polarity|not easily; just won't|V-nai|なし|2|N|-|any|any|Expected change doesn't happen|n3_kesshite,n3_totemo_nai,n3_betsu_ni|Takes longer than hoped: バスがなかなか来ない. With a positive verb/adj it means "quite".|もう30分も待っているのに、バスが＿＿＿来＿＿＿。|なかなか…ない|I've been waiting 30 minutes, but the bus just won't come.|めったに is about frequency; fails because you're waiting for one bus.
n3_masaka|まさか|まさか〜ないだろう,まさか〜とは|N3|adverb|disbelief|surely not; no way|plain-form|なし|2|N|0|any|any|Often 〜とは思わなかった|n3_wake_ga_nai,n4_kamoshirenai,n3_betsu_ni|Disbelief at something unlikely: まさか彼が犯人だとは思わなかった.|＿＿＿あの優しい彼がうそをつくとは思わなかった。|まさか|I never imagined that kind man would lie.|かもしれない goes at the end; まさか opens a sentence of disbelief.
n3_mushiro|むしろ|〜よりむしろ|N3|adverb|rather|rather; if anything|plain-form|なし|3|N|0|any|any|Often 〜というより、むしろ|n2_douse,n2_sekkaku,n2_semete|Of two options, the second fits better: 彼は先生というより、むしろ友達だ.|この映画は子ども向けというより、＿＿＿大人が楽しめる作品だ。|むしろ|This film is less for kids and, if anything, more for adults.|かえって is an unexpected opposite result; むしろ chooses the better description.
n3_ba_noni|〜ばいいのに／〜ば〜のに|たらいいのに|N3|condition|regret-wish|if only; you should just (wish contrary to reality)|V-ba|ば,のに|2|N|0|emotion_eval|any|Present wish or past regret|n3_to_ii,n4_noni,n3_ba_hodo|A wish contrary to reality: もっと早く言えばいいのに.|そんなに眠いなら、早く寝れば＿＿＿。|いいのに|If you're that sleepy, you should just go to bed.|といい follows V-dict; fails after 寝れば.
n3_bakari_de|〜ばかりで（〜ない）|ばかりで|N3|extent-limit|only-no-action|only X and nothing else (criticism)|V-dict,N|ばかり,で|3|N|-|any|any|Second clause is negative|n3_te_bakari,n2_bakari_ka,n2_bakari_da|All talk, no action: 彼は文句を言うばかりで、何もしない.|彼は口で言う＿＿＿、実際には何もしない。|ばかりで|He only talks and never actually does anything.|ばかりか adds "not only… but also"; fails because the second clause is negative.
n3_tame_cause|〜ため(に)（原因）|ため,ためだ|N3|cause|formal-cause|because of; due to (formal, neutral)|plain-form(na-adj/N+な),N+の|ため|4|N|0|any|any|Notices, news|n3_okagede,n4_node,n3_tabi_ni|Neutral formal cause: 大雪のため、電車が遅れています.|大雪の＿＿＿、本日の授業は休みとなります。|ため|Due to heavy snow, today's classes are cancelled.|せいで is blame; おかげで is thanks; ため is neutral and formal.
```

### S1 GRAMMAR_N2
```
id|pattern|variants|level|cluster|subcluster|meaning_en|connection|particles_in_pattern|formality|spoken_only|polarity|main_clause|subject|tense_note|contrast_ids|nuance|example_jp|answer|example_en|trap
n2_kara_iu_to|〜から言うと／〜から言って|から言えば|N2|standpoint-evaluation|viewpoint|in terms of; judging from (a criterion)|N|から|3|N|0|any|any|Criterion, not a person|n3_nitotte,n3_nitsuite,n2_ni_kakete_wa|Judges by a criterion or standard: 経験から言うと／品質から言えば. Close to からすると.|私の経験＿＿＿、この方法が一番効果的だ。|から言うと|From my experience, this method is the most effective.|にとって needs a person or group; fails because 経験 is a criterion.
n2_bakari_da|〜ばかりだ|ばかりで|N2|tendency-change|worsening|keeps getting (worse)|V-dict|ばかり|3|N|-|neg_result|any|Ongoing change|n2_tsutsu_aru,n3_te_bakari,n2_bakari_ka|One-way change toward a bad state: 病状は悪くなるばかりだ.|薬を飲んでいるのに、熱は上がる＿＿＿だ。|ばかり|Despite the medicine, the fever keeps rising.|一方だ also works but is neutral; ばかりだ is only for bad changes.
n2_ka_to_iu_to|〜かというと／〜かといえば|かというと〜ない|N2|topic-regarding|question-answer|if you ask whether/why ~, (the answer is)|plain-form|か,と|3|N|0|any|any|Often なぜ〜かというと〜からだ|n3_toiu_noha,n3_to_ieba,n3_karatoitte|Poses a question, then answers it: なぜ遅れたかというと、電車が止まったからだ. Also 〜かというと、そうでもない.|なぜ日本語を勉強している＿＿＿、日本の大学に入りたいからです。|かというと|The reason I'm studying Japanese is that I want to enter a Japanese university.|といえば is "speaking of"; fails because なぜ needs か.
n2_kko_nai|〜っこない|っこないよ|N2|possibility-judgment|impossible-casual|no way; no chance (casual)|V-masu-stem|なし|1|Y|-|any|any|Often with a potential verb|n3_wake_ga_nai,n2_you_ga_nai,n3_zurai|Casual strong denial: そんなこと、できっこない.|一週間で漢字を千個覚えるなんて、でき＿＿＿よ。|っこない|There's no way you can learn 1,000 kanji in a week.|わけがない needs the plain form (できるわけがない); fails after the stem.
n2_wo_to_shite|〜を〜として／〜を〜とする|を〜とした,を〜とする|N2|standpoint-evaluation|treat-as|treating A as B; with A as B|N|を,として|4|N|0|any|any|Assigns role or purpose|n2_wo_chuushin_ni,n2_wo_moto_ni,n2_ni_motozuite|Gives something a role or purpose: 留学生を対象とした奨学金／環境保護を目的として.|この奨学金は、留学生＿＿＿対象＿＿＿作られた。|を…として|This scholarship was created with international students as its target.|を中心に means "centered on"; fails because 対象 needs として.
n2_dake_wa|〜だけは|だけのことはする|N2|extent-limit|at-least-did|at least (did all one could)|V-dict,V-potential|だけ,は|2|N|0|any|same|Often V だけは V た|n2_dake_atte,n2_dake_ni,n2_dake_mashi|Did what one could, whatever the result: 結果はともかく、やるだけはやった.|結果はどうなるか分からないが、やる＿＿＿やった。|だけは|I don't know how it'll turn out, but I did everything I could.|だけあって means "as expected of"; fails because the verb repeats.
n2_de_shika_nai|〜でしかない|にすぎない|N2|extent-limit|merely|nothing more than; merely|N|で,しか|4|N|-|any|any|Low evaluation|n2_ni_hoka_naranai,n3_shika_nai,n2_ni_soui_nai|Stresses low value: それは言い訳でしかない. Same as にすぎない.|どんなに立派なことを言っても、それは理想＿＿＿。|でしかない|However fine it sounds, it's nothing more than an ideal.|にほかならない asserts "exactly X" positively; fails because the tone is dismissive.
n2_kai_ga_aru|〜かいがある|がいがある,かいがない,かいもなく|N2|standpoint-evaluation|worth-it|worth the effort (it paid off)|V-ta,N+の|かい,が|3|N|+|pos_result|any|Effort rewarded|n2_ni_ataisuru,n2_ageku,n3_seide|Your own effort was rewarded: 頑張ったかいがあって合格した. Compounds: やりがい, 生きがい.|毎日練習した＿＿＿、優勝することができた。|かいがあって|My daily practice paid off and I won the championship.|おかげで credits someone or something else; かいがあって rewards your own effort.
n2_madashimo|〜ならまだしも／〜はまだしも|はまだしも|N2|concession|acceptable-but|X would be acceptable, but (not Y)|N,plain-form|なら,まだしも|3|N|-|emotion_eval|any|Second clause unacceptable|n2_wa_mochiron,n3_kurai,n2_nomi|Contrasts a tolerable case with an intolerable one: 一度ならまだしも、三度も遅刻するとは.|一度＿＿＿、毎日遅刻するのは問題だ。|ならまだしも|Once would be one thing, but being late every day is a problem.|はともかく just sets a topic aside; ならまだしも contrasts acceptable vs unacceptable.
n2_mama_ni|〜ままに|がままに,ままを|N2|other|as-one-pleases|as (feelings or someone) dictate|V-dict,N+の|ままに|4|N|0|any|any|Often 気の向くままに|n3_toori_ni,n3_nishitagatte,n3_uchi_ni|Acting as desire or another person's will dictates: 足の向くままに歩く／言われるままにサインした.|旅行の計画は立てず、気の向く＿＿＿旅をしたい。|ままに|I want to travel without plans, wherever my heart leads.|とおりに follows a plan or instructions; fails with 気の向く (whim).
n2_naka_wo|〜中を／〜中|中を,中では|N2|time|amid|amid; in the midst of (despite conditions)|N+の,i-adj|を|4|N|0|any|any|Polite: お忙しい中を|n2_tokoro_wo,n3_tochuu_de,n3_tokoro_datta|Acting despite the surrounding conditions: 雨の中を走った／お忙しい中ありがとうございます.|大雨の＿＿＿、たくさんの人が集まってくれた。|中を|Despite the heavy rain, many people came.|途中で is a point along a route; fails with weather surroundings.
n2_neba_naranai|〜ねばならない|ねばならぬ,ねば|N2|obligation|must-formal|must (formal, written)|V-nai-stem|ねば|5|N|0|any|any|する → せねば|n4_nakereba_naranai,n3_nai_to,n3_beki|Written, old-fashioned "must": 我々は努力せねばならない.|この問題は、早急に解決せ＿＿＿。|ねばならない|This problem must be solved promptly.|なければならない needs しな-; fails after せ.
n2_ni_tsuke|〜につけ／〜につけて|につけ〜につけ,何かにつけて|N2|time|every-time-feeling|whenever (X, a feeling comes up)|V-dict,N|につけ|4|N|0|emotion_eval|any|Main clause: feeling or memory|n2_ni_tsuki_1,n3_ni_kakete,n2_ni_kagitte|Each time X, a feeling arises: この写真を見るにつけ、故郷を思い出す.|この歌を聞く＿＿＿、学生時代を思い出す。|につけ|Whenever I hear this song, I remember my school days.|たびに also fits but is neutral; につけ needs a feeling or memory clause.
n2_nite|〜にて|にて|N2|other|formal-de|at; in; by (formal で)|N|にて|5|N|0|any|any|Notices and letters|n2_ni_oite,n3_nitsuite,n3_nitotte|Written formal で for place, means or time: 会場にて受付／メールにてご連絡ください.|結果は後日、メール＿＿＿お知らせいたします。|にて|We will notify you of the results by email later.|において is for places and fields, not means; fails with メール.
n2_no_ue_dewa|〜の上では|上では|N2|standpoint-evaluation|on-paper|according to (on paper, in the data)|N|の,上,では|4|N|0|any|any|Contrasts with reality|n2_ue_jou,n3_ni_yoru_to,n2_kara_suru_to|What a record says, often vs reality: 暦の上では春だが、まだ寒い.|暦の＿＿＿もう春だが、まだまだ寒い日が続いている。|上では|According to the calendar it's already spring, but cold days continue.|によると needs そうだ at the end; fails before もう春だ.
n2_nu|〜ぬ|ず,ぬまま|N2|other|classical-negative|not (classical ない)|V-nai-stem|なし|5|N|-|any|any|する → せぬ; can modify nouns|n3_zu_ni,n2_mai_1,n2_neba_naranai|Old or formal negative in set phrases: 知らぬ間に／思わぬ事故／見知らぬ人.|知ら＿＿＿間に、雨が降り出していた。|ぬ|Before I knew it, it had started raining.|ず cannot modify a noun directly; ぬ can (知らぬ間).
n2_o_negau|お〜願う／ご〜願う|お〜願います,ご〜願います|N2|keigo|formal-request|please (formal written request)|V-masu-stem,N|お,ご|5|N|0|any|diff|Notices, announcements|n2_o_suru,n2_o_ni_naru,n5_te_kudasai|Polite written request: ご協力願います／お静かに願います.|工事中のため、＿＿＿注意＿＿＿。|ご…願います|Due to construction, please be careful.|ご〜する is the speaker's humble action; fails because this asks others to act.
n2_tamae|〜たまえ|たまえ|N2|request-permission|superior-command|do (command from a male superior)|V-masu-stem|なし|2|N|0|any|diff|Male superior to junior|n3_te_goran,n5_te_kudasai,n3_kake|Old-fashioned male command to a junior: 君もやってみたまえ.|（社長が部下に）君、こちらに座り＿＿＿。|たまえ|(The president to a subordinate) You, sit over here.|なさい also follows the stem; たまえ is the male superior's style.
n2_te_bakari_wa_irarenai|〜てばかりはいられない|てばかりもいられない|N2|obligation|cannot-keep|can't just keep doing X|V-te|ばかり,は|3|N|0|any|same|Need to change attitude|n3_te_bakari,n2_dokoro_dewa_nai,n3_te_hajimete|You can't stay passive: 泣いてばかりはいられない.|いつまでも悲しんで＿＿＿。前を向いて進もう。|ばかりはいられない|I can't keep grieving forever. Let's move forward.|てばかりいる complains about a habit; fails because the sentence is a resolution.
n2_te_ite_wa|〜ていては|ていたら,てばかりいては|N2|condition|bad-continuation|if you keep doing X (bad result)|V-te|は|3|N|-|neg_result|any|Main clause negative|n2_you_dewa,n3_te_bakari,n3_te_hajimete|Warns that continuing X leads somewhere bad: そんなに遊んでいては合格できない.|毎日遅くまでゲームをして＿＿＿、成績が下がるのも当然だ。|いては|If you play games till late every day, of course your grades drop.|ようでは also warns but follows the plain form; fails after the te-form.
n2_te_made|〜てまで|までして|N2|emphasis|go-so-far|even going so far as to|V-te|まで|3|N|-|emotion_eval|any|Main: not worth it|n2_dokoro_ka,n3_te_hajimete,n2_te_koso|Extreme means, usually criticized: 借金してまで旅行したくない.|借金をして＿＿＿、高い車を買いたいとは思わない。|まで|I don't want an expensive car if I have to go into debt for it.|てでも shows determination ("even if I have to"); てまで questions whether it's worth it.
n2_te_wa_naranai|〜てはならない|てはならぬ|N2|obligation|prohibition-formal|must not (formal, moral)|V-te|は|4|N|-|any|any|Laws, morals|n2_te_wa_irarenai,n3_te_bakari,n3_te_hajimete|Strong formal prohibition: 過去の過ちを忘れてはならない.|この悲劇を、決して忘れて＿＿＿。|はならない|We must never forget this tragedy.|ていられない means "can't afford to"; fails because this is a moral prohibition.
n2_to_douji_ni|〜と同時に|とともに|N2|time|simultaneity|at the same time as; while also|V-dict,N|と|3|N|0|any|any|Also two aspects at once|n2_totan,n2_shidai_1,n3_uchi_ni|Two events at once, or two feelings at once: 卒業と同時に結婚した／うれしいと同時に寂しい.|ベルが鳴る＿＿＿、生徒たちは教室を飛び出した。|と同時に|As soon as the bell rang, the students rushed out of the classroom.|とたん needs V-ta (鳴ったとたん); fails after 鳴る.
n2_fuu_ni|〜ふうに／〜というふうに|こんなふうに,そんなふうに|N2|appearance|manner|in this way; like (manner)|N+の,plain-form|ふう,に|2|N|0|any|any|With こんな／そんな／どんな|n3_toori_ni,n3_mitai,n2_ue_de_1|Describes a manner, softer than ように: こんなふうに書いてください.|この部分は、こんな＿＿＿書けばいいですよ。|ふうに|You can write this part like this.|ように needs この (このように); fails after こんな.
n2_to_iu_koto_wa|〜ということは|ってことは|N2|result|logical-conclusion|that means; which means (inference)|plain-form|という,は|2|N|0|any|any|Leads to a conclusion|n3_wake_da,n3_toiu_noha,n3_toiu_koto_da|Draws a conclusion from a fact: 電気が消えているということは、留守だろう.|部屋の電気が消えている＿＿＿、もう寝たんだろう。|ということは|The light in the room is off, which means he's already asleep.|というのは defines or gives a reason; fails because this draws a conclusion.
n2_toka_de|〜とかで|とかいうことで|N2|conjecture-hearsay|vague-hearsay-reason|apparently because (vague hearsay reason)|plain-form|とか,で|2|N|0|fact_past|third_person_only|Someone else's stated reason|n3_toka,n3_tte,n3_okagede|Passes on a reason heard vaguely: 田中さんは風邪とかで休んでいる.|山田さんは、急用ができた＿＿＿、今日の会議を欠席した。|とかで|Yamada missed today's meeting, apparently because something urgent came up.|せいか is the speaker's own guess; とかで passes on someone's stated reason.
n2_tomo|〜とも|くとも,ようとも|N2|concession|even-if-formal|even if; no matter (formal)|i-adj-ku,V-vol|とも|4|N|0|any|any|Also 少なくとも／遅くとも|n4_temo,n3_tatoe_temo,n2_ni_shiro|Formal concession: どんなに苦しくとも／何があろうとも.|周りに何と言われよう＿＿＿、自分の道を進むつもりだ。|とも|Whatever people say, I intend to follow my own path.|ても cannot follow the volitional よう; fails after 言われよう.
n2_toshite_nai|一〜として〜ない|誰一人として,一日として|N2|emphasis|total-negation|not even one|number|として|4|N|-|any|any|一 + counter + として + negative|n2_sukoshimo,n3_kurai,n3_goto_ni|Absolute zero: 誰一人として来なかった／一日として休まなかった.|その質問に答えられた学生は、一人＿＿＿い＿＿＿。|として…なかった|Not a single student could answer the question.|一人も is the neutral version; 一人として is stronger and more formal.
n2_ue_wa|〜上は|うえは|N2|cause|logical-obligation|now that; since (formal resolve)|V-dict,V-ta|上,は|4|N|0|will_ok|same|Main: resolve or duty|n2_ue_ni,n3_tokoro_datta,n3_tabi_ni|Stiff, formal "now that": 引き受けた上は、最後までやる. Same as 以上は／からには.|この仕事を引き受けた＿＿＿、最後まで責任を持ってやり遂げます。|上は|Now that I've taken this job, I'll see it through responsibly.|上に means "besides"; fails because the main clause is a resolution.
n2_yori_formal|〜より（起点）|より|N2|other|formal-from|from (formal から)|N|より|5|N|0|any|any|Notices, speeches|n2_nite,n2_ni_oite,n4_made_ni|Written から for a start time or place: 会議は十時より始めます.|ただ今＿＿＿、入学式を始めます。|より|We will now begin the entrance ceremony.|までに is a deadline; fails because this marks a starting point.
n2_you_ka_mai_ka|〜(よ)うか〜まいか|ようかどうか|N2|intention-will|undecided|whether to do it or not (hesitation)|V-vol|か,まい|4|N|0|any|same|With 迷う／悩む|n2_ka_ina_ka,n2_mai_1,n3_to_ieba|Torn between doing and not doing: 行こうか行くまいか迷っている.|会社を辞めよう＿＿＿、辞め＿＿＿、まだ迷っている。|か…まいか|I'm still torn over whether to quit my job.|か否か needs the plain form (辞めるか否か); fails after 辞めよう.
n2_koto_ni_wa_naranai|〜ことにはならない|ことにならない|N2|possibility-judgment|does-not-count|doesn't mean; doesn't count as|plain-form|こと,には|3|N|0|any|any|Often 〜だけでは〜ことにはならない|n3_karatoitte,n3_koto_wa_nai,n3_ni_chigai_nai|Doing X does not qualify as Y: 本を読んだだけでは理解したことにはならない.|教科書を読んだだけでは、理解した＿＿＿。|ことにはならない|Just reading the textbook doesn't mean you've understood it.|わけではない is close; ことにはならない says X doesn't qualify as Y.
n2_zu_jimai|〜ずじまい|ずじまいだ,ずじまいで|N2|result|never-got-to|ended up never doing|V-nai-stem|ず|3|N|-|fact_past|any|Past; chance lost|n3_zu_ni,n3_tokoro_datta,n2_kiri|Meant to, but the chance passed: 結局、気持ちを言えずじまいだった.|旅行中、忙しくて有名な寺には行か＿＿＿だった。|ずじまい|During the trip I was so busy I never got to visit the famous temple.|ずに needs a following verb; fails before だった.
n2_kiri_ga_nai|〜たらきりがない／〜ばきりがない|ときりがない|N2|extent-limit|endless|there's no end once you start (doing X)|V-ta,V-ba|きり,が|2|N|-|any|any|Conditional + きりがない|n2_kiri,n3_shika_nai,n2_hoka_nai|Endless if you start: 欲を言えばきりがない／心配し始めたらきりがない.|細かいことを気にし始めたら＿＿＿。|きりがない|Once you start worrying about small things, there's no end to it.|きり alone means "since/only"; fails because this means endless.
n2_ni_mo_mashite|〜にもまして|何にもまして|N2|comparison|even-more-than|even more than (before or usual)|N|に,も|4|N|0|any|any|Often 以前にもまして|n2_ni_kuwaete,n3_hodo_nai,n3_toshite|Stronger than an already-high standard: 今年は去年にもまして暑い.|今年の夏は、去年＿＿＿暑い日が続いている。|にもまして|This summer the hot days are going on even more than last year.|に比べて is a neutral comparison; にもまして means it was already X and is now even more.
n2_nari_ni|〜なりに／〜なりの|なりの|N2|standpoint-evaluation|within-limits|in one's own way (within limits)|N,plain-form|なり|3|N|0|any|any|Often 私なりに, 子どもなりに|n3_rashii,n3_nitotte,n2_dake_ni|Doing one's best within one's limits: 私なりに頑張った.|結果はよくなかったが、私＿＿＿精一杯頑張った。|なりに|The result wasn't good, but I did my best in my own way.|として is a role; fails because なりに means within my own limits.
n2_mamire|〜まみれ|まみれだ,まみれの|N2|appearance|covered-in|covered in (mud, sweat, blood, dust)|N|なし|3|N|-|any|any|Surface covered with liquid or dirt|n3_ppoi,n3_gimi,n2_ge|Whole surface covered with something messy: 汗まみれ／泥まみれ／血まみれ.|サッカーの試合の後、子どもたちは泥＿＿＿になって帰ってきた。|まみれ|After the soccer match, the kids came home covered in mud.|だらけ also works for mud; まみれ can't be used for scratches or mistakes.
n2_gatera|〜がてら|がてら|N2|time|while-at-it|while (doing X, also do Y)|N,V-masu-stem|なし|4|N|0|will_ok|same|X is often a movement|n3_tsuide_ni,n5_nagara,n2_ue_de_1|Two things on one outing: 散歩がてら買い物する.|駅まで散歩＿＿＿、パンを買いに行った。|がてら|I took a walk to the station and bought bread on the way.|ついでに needs の after a noun; fails directly after 散歩.
n2_tokoro_wo|〜ところを（恐縮）|ところ|N2|keigo|polite-apology|despite your (busy) situation — polite|plain-form,i-adj,N+の|を|4|N|0|any|any|Set phrases of thanks or apology|n4_noni,n3_uchi_ni,n3_saichuu_ni|Polite acknowledgment of the listener's situation: お忙しいところをありがとうございます.|お休みの＿＿＿、お電話してすみません。|ところを|Sorry to call you on your day off.|のに needs な after a noun; ところを is the polite set phrase.
n2_kagiri_da|〜限りだ|かぎりだ|N2|standpoint-evaluation|extreme-feeling|extremely (feeling); couldn't be more|i-adj,na-adj+な|かぎり|4|N|0|emotion_eval|same|Speaker's own emotion|n3_te_tamaranai,n2_te_naranai,n3_hodo|Strong personal feeling, formal: うれしい限りです／心細い限りだ.|皆さんに祝っていただき、うれしい＿＿＿です。|限り|I'm overjoyed to be celebrated by everyone.|てたまらない needs the te-form; fails after うれしい.
n2_te_kara_to_iu_mono|〜てからというもの|てからというもの|N2|time|since-changed|ever since X (things changed)|V-te|から,という,もの|4|N|0|any|any|Main: a lasting change|n2_te_kara_denai_to,n3_te_bakari,n3_te_mo_kamawanai|Since a turning point, a big change has continued: 子どもが生まれてからというもの、生活が一変した.|子どもが生まれて＿＿＿、夫は毎日早く帰ってくるようになった。|からというもの|Ever since our child was born, my husband comes home early every day.|て以来 also fits; からというもの stresses a dramatic change.
n2_sukoshimo|少しも〜ない／ちっとも〜ない|ちっとも,全く,全然|N2|adverb|negative-polarity|not at all|V-nai,i-adj-ku|も|2|N|-|any|any|Always negative; ちっとも is casual|n2_roku_ni,n3_mettani,n3_nakanaka|Complete negation: 少しも疲れていない／ちっとも分からない.|あの映画は、＿＿＿面白く＿＿＿。|少しも…なかった|That movie wasn't interesting at all.|ろくに means "not properly"; fails with an adjective.
n2_roku_ni|ろくに〜ない|ろくな〜ない|N2|adverb|negative-polarity|not properly; barely (insufficiently)|V-nai|なし|2|N|-|any|any|Critical tone|n3_mettani,n3_betsu_ni,n3_kesshite|Not done to an acceptable level: ろくに寝ていない／ろくに勉強もしないで.|昨日は忙しくて、＿＿＿寝てい＿＿＿。|ろくに…ない|I was busy yesterday and barely slept.|めったに is about frequency; fails for one night's sleep.
n2_douse|どうせ|どうせなら|N2|adverb|resignation|anyway (resigned, it's no use)|plain-form|なし|2|N|-|any|any|Negative resignation|n2_sekkaku,n2_semete,n2_kaette|The result is fixed anyway: どうせ間に合わない. どうせなら = since I'm doing it anyway.|＿＿＿今から急いでも、間に合わないよ。|どうせ|We won't make it anyway, even if we hurry now.|せっかく values an effort or chance; fails because the tone is resignation.
n2_sekkaku|せっかく|せっかくの,せっかく〜のに|N2|adverb|wasted-chance|with much trouble; a precious (chance)|plain-form|なし|2|N|0|any|any|Often 〜のに／〜から|n2_douse,n2_semete,n2_kaette|A valued effort or opportunity, often wasted: せっかく作ったのに／せっかくだから.|＿＿＿作ったのに、誰も食べてくれなかった。|せっかく|I went to the trouble of making it, but nobody ate it.|どうせ is resignation in advance; fails with 作ったのに (wasted effort).
n2_semete|せめて|せめて〜だけでも|N2|adverb|minimum-wish|at least (the minimum I hope for)|plain-form|なし|2|N|0|will_ok|any|With a wish, request or volition|n2_douse,n2_sekkaku,n2_kaette|The minimum one hopes for: せめて一言謝ってほしい.|全部は無理でも、＿＿＿半分だけでも終わらせたい。|せめて|Even if I can't do it all, I want to finish at least half.|少なくとも is a factual minimum; せめて is a wish.
n2_kaette|かえって|かえって〜になる|N2|adverb|opposite-result|on the contrary; instead (unexpected reverse)|plain-form|なし|3|N|0|any|any|Result opposite to the aim|n2_douse,n2_sekkaku,n2_semete|An action meant to help gives the opposite result: 薬を飲んだら、かえって悪くなった.|手伝おうとしたら、＿＿＿迷惑をかけてしまった。|かえって|I tried to help, but caused trouble instead.|むしろ picks the better of two descriptions; かえって is an unexpected opposite result.
n2_douyara|どうやら|どうやら〜らしい|N2|adverb|apparently|apparently; it seems (from the evidence)|plain-form|なし|3|N|0|any|any|With らしい／ようだ|n3_masaka,n2_douse,n2_sekkaku|A conclusion reached from clues: どうやら道に迷ったらしい.|＿＿＿道を間違えたらしい。さっきから同じ所を歩いている。|どうやら|It seems we took the wrong road. We keep walking past the same place.|まさか expresses disbelief; fails with らしい (a conclusion from evidence).
n2_yohodo|よほど／よっぽど|よほどの|N2|adverb|very-inferred|very; must be really (inferred degree)|plain-form|なし|3|N|0|any|any|Often よほど〜のだろう|n3_masaka,n2_kaette,n2_semete|Infers a high degree from a result: 一日中寝ているなんて、よほど疲れていたのだろう.|一日中寝ているなんて、＿＿＿疲れていたのだろう。|よほど|He slept all day; he must have been really tired.|どうやら pairs with らしい／ようだ; よほど pairs with のだろう.
```

### S2 CONFUSABLE_GROUPS
```
group_id|pattern_ids|dimension_that_differs|rule|test_sentence_jp|answer_id|why_others_fail
gs01|n3_kesshite,n3_mettani,n2_roku_ni,n2_sukoshimo|meaning|決して = never (promise, strong denial); めったに = rarely (frequency); ろくに = not properly; 少しも = not at all (amount).|約束します。このことは＿＿＿誰にも言い＿＿＿。|n3_kesshite|n3_mettani:frequency, not a promise; n2_roku_ni:means "not properly", not a refusal; n2_sukoshimo:measures an amount, not a promise
gs02|n2_sekkaku,n2_douse,n2_semete,n2_kaette|meaning|せっかく = valued effort or chance (often wasted); どうせ = resigned; せめて = minimum wish; かえって = opposite result.|＿＿＿の休みなのに、雨で出かけられない。|n2_sekkaku|n2_douse:resigned "anyway", cannot take の here; n2_semete:a minimum wish, not a precious chance; n2_kaette:an opposite result, not a chance
gs03|n3_ippouda,n2_bakari_da,n2_tsutsu_aru|polarity|一方だ = one-way change (good or bad); ばかりだ = worsening only; つつある needs the masu-stem.|毎日練習しているので、彼の日本語は上手になる＿＿＿だ。|n3_ippouda|n2_bakari_da:only for bad changes, but this one is good; n2_tsutsu_aru:needs the masu-stem (なりつつある)
gs04|n2_kko_nai,n3_wake_ga_nai,n2_mai_2|connection|っこない follows the masu-stem (casual); わけがない follows the plain form; まい is stiff and written.|こんな難しい問題、子どもに解け＿＿＿よ。|n2_kko_nai|n3_wake_ga_nai:needs the plain form (解けるわけがない); n2_mai_2:stiff written style that clashes with casual よ
gs05|n3_darake,n2_mamire,n3_ppoi|meaning|だらけ = full of (also scratches, mistakes); まみれ = surface covered with liquid or dirt; っぽい = -ish.|転んで、ひざが傷＿＿＿になった。|n3_darake|n2_mamire:only for mud, sweat, blood or dust on a surface, not scratches; n3_ppoi:means "-ish", not "full of"
gs06|n2_gatera,n3_tsuide_ni,n5_nagara|connection|がてら attaches directly to a noun; ついでに needs N+の; ながら needs a verb stem.|駅まで散歩＿＿＿、パンを買いに行った。|n2_gatera|n3_tsuide_ni:needs の after a noun (散歩のついでに); n5_nagara:needs a verb stem (散歩しながら)
gs07|n2_te_kara_denai_to,n2_te_irai,n2_te_kara_to_iu_mono|meaning|てからでないと = not until X (a condition); て以来 and てからというもの = since a past point.|先生の許可をもらって＿＿＿、帰ってはいけない。|n2_te_kara_denai_to|n2_te_irai:means "ever since", not a condition; n2_te_kara_to_iu_mono:describes a change since a past event, not a condition
gs08|n3_koto_rule,n3_koto_da,n3_mono_da|formality|Bare こと ends written rules; ことだ is spoken advice; ものだ states a general norm.|【図書館の注意】借りた本は二週間以内に返却する＿＿＿。|n3_koto_rule|n3_koto_da:spoken advice to a person, not a notice; n3_mono_da:a general truth or norm, not a written rule
gs09|n3_mettani,n3_nakanaka,n3_kesshite|meaning|めったに = rarely (frequency); なかなか = not easily (impatience); 決して = absolutely never.|このあたりでは、雪は＿＿＿降ら＿＿＿。冬でも一、二回だ。|n3_mettani|n3_nakanaka:impatience at a delay, not yearly frequency; n3_kesshite:absolute never, but it does snow once or twice
gs10|n3_ni_yoru_to,n3_niyotte,n3_nitotte|meaning|によると = information source (with そうだ); によって = means, cause or agent; にとって = for someone.|ニュース＿＿＿、来月から電気代が上がるそうだ。|n3_ni_yoru_to|n3_niyotte:means, cause or agent, not an information source; n3_nitotte:"for someone", a viewpoint
gs11|n3_bakari_de,n2_bakari_ka,n3_te_bakari|connection|ばかりで (V-dict) + negative clause = only X, no action; ばかりか adds "also"; てばかりいる needs the te-form.|彼は文句を言う＿＿＿、自分では何もしない。|n3_bakari_de|n2_bakari_ka:adds a further point, but this clause is a negative contrast; n3_te_bakari:needs the te-form (言ってばかり)
gs12|n2_to_douji_ni,n2_totan,n2_shidai_1|connection|と同時に follows V-dict or N; とたん needs V-ta; 次第 needs the masu-stem and a will clause.|ベルが鳴る＿＿＿、生徒たちは教室を飛び出した。|n2_to_douji_ni|n2_totan:needs V-ta (鳴ったとたん); n2_shidai_1:needs the masu-stem and a will or request clause
gs13|n2_nari_ni,n3_toshite,n3_rashii|meaning|なりに = in one's own way, within limits; として = in the role of; らしい = typical of.|子どもは子ども＿＿＿、いろいろ考えているのだ。|n2_nari_ni|n3_toshite:a role or capacity, not "in its own way"; n3_rashii:"typical of" needs らしく before a verb
gs14|n2_kagiri_da,n3_te_tamaranai,n2_te_naranai|connection|限りだ follows the adjective directly (formal); てたまらない and てならない need the te-form.|皆さんにお祝いしていただき、うれしい＿＿＿です。|n2_kagiri_da|n3_te_tamaranai:needs the te-form (うれしくてたまらない); n2_te_naranai:needs the te-form (うれしくてならない)
```


<!-- SUPPLEMENT 2026-12-05 (b): full rows with example sentences for the N5/N4 compact patterns. Same ids as S11, so these full rows take priority. -->

### S3 GRAMMAR_N4_N5_FULL
```
id|pattern|variants|level|cluster|subcluster|meaning_en|connection|particles_in_pattern|formality|spoken_only|polarity|main_clause|subject|tense_note|contrast_ids|nuance|example_jp|answer|example_en|trap
n5_desu|〜です／〜だ|だ,である|N5|other|copula|is; am; are|N,na-adj,i-adj|なし|2|N|0|any|any|Past: でした／だった|n5_masu,n5_nai,n5_ga_subj|です is polite, だ is plain. i-adj + です has no だ form (高いだ is wrong).|わたしは学生＿＿＿。|です|I am a student.|ます follows a verb stem; fails after the noun 学生.
n5_masu|〜ます|ません,ました,ませんでした|N5|other|polite-verb|polite verb ending|V-masu-stem|なし|3|N|0|any|any|Past: ました|n5_nai,n5_desu,n5_te_iru|Polite non-past for verbs: 行きます／食べません.|毎朝コーヒーを飲み＿＿＿。|ます|I drink coffee every morning.|ない needs the nai-stem (飲まない); fails after 飲み.
n5_nai|〜ない|なかった|N5|other|negative|negative (plain form)|V-nai|なし|1|N|-|any|any|Past: なかった|n5_masu,n5_desu,n5_tai|Plain negative: 行かない／食べない. する → しない, 来る → こない.|今日は雨だから、どこにも行か＿＿＿。|ない|It's raining today, so I won't go anywhere.|ます needs the masu-stem (行きます); fails after 行か.
n5_ga_subj|〜が（主語）|が|N5|other|subject|subject marker (new info, question words)|N|が|2|N|0|any|any|Question words take が|n5_wa,n5_wo,n5_de|Marks the subject, especially new information or after question words: だれが来ましたか.|「だれ＿＿＿来ましたか。」「田中さんが来ました。」|が|"Who came?" "Mr. Tanaka came."|は can't follow question words like だれ; fails because the subject is what's being asked.
n5_wa|〜は（主題）|は|N5|topic-regarding|topic|topic marker (as for)|N|は|2|N|0|any|any|Also contrast: AはBが…|n5_wo,n5_ni,n5_de|Marks the topic of the sentence; also contrast: 肉は食べるが、魚は食べない.|今日＿＿＿いい天気ですね。|は|It's nice weather today, isn't it.|が would single out "today" as new information; は sets it as the topic.
n5_mo|〜も|も|N5|addition|also|also; too; (with negative) not either|N|も|2|N|0|any|any|Replaces は／が／を|n5_dake,n5_wo,n5_de|Adds a similar item: 私も行きます／私も行きません.|田中さんは学生です。山田さん＿＿＿学生です。|も|Mr. Tanaka is a student. Mr. Yamada is a student too.|だけ means "only"; fails because the sentence adds a similar item.
n5_no|〜の|の|N5|other|noun-link|of; 's (links nouns)|N|の|2|N|0|any|any|N の N|n5_ga_subj,n5_to,n5_ni|Links two nouns: 私の本／日本語の先生.|これは私＿＿＿かばんです。|の|This is my bag.|と means "and／with"; fails because this shows ownership.
n5_wo|〜を|を|N5|other|object|object marker; route (through)|N|を|2|N|0|any|any|Also route: 公園を歩く|n5_ni,n5_de,n5_ga_subj|Marks the direct object, or the route of movement: 本を読む／橋を渡る.|毎晩、日本語の本＿＿＿読みます。|を|I read Japanese books every night.|に marks destination or time; fails because 本 is the object of 読む.
n5_ni|〜に|に|N5|time|time-destination|at (clock time); to; in (where something is)|N,number|に|2|N|0|any|any|Clock times and dates take に|n5_de,n5_wo,n5_e|Time point, destination, place of existence: 7時に起きる／東京に住んでいる.|毎朝7時＿＿＿起きます。|に|I get up at 7 every morning.|で marks where an action happens, not a clock time.
n5_de|〜で|で|N5|other|place-means|at (place of action); by (means)|N|で|2|N|0|any|any|Action verbs take で|n5_ni,n5_wo,n5_e|Place where an action happens, or a means: 図書館で勉強する／バスで行く.|図書館＿＿＿勉強します。|で|I study at the library.|に marks where something exists; actions take で.
n5_e|〜へ|へ|N5|other|direction|toward; to|N|へ|2|N|0|any|any|Pronounced え|n5_de,n5_wo,n5_to|Direction of movement with 行く／来る／帰る: 日本へ行く. Close to に.|来年、日本＿＿＿行きたいです。|へ|I want to go to Japan next year.|で marks a place of action; fails with 行く (movement).
n5_to|〜と|と|N5|addition|and-with|and (complete list); with (partner)|N|と|2|N|0|any|any|Lists everything|n5_ya,n5_wo,n5_de|Lists all items, or marks a partner: パンと卵／友達と行く.|昨日、友達＿＿＿映画を見に行きました。|と|Yesterday I went to see a movie with a friend.|や lists examples; fails because 友達 is a partner here.
n5_ya|〜や|や〜など|N5|example-listing|non-exhaustive|and (some examples)|N|や|2|N|0|any|any|Often や〜など|n5_wo,n5_de,n5_ni|Lists examples and implies there are more: りんごやバナナなど.|かばんの中に、本＿＿＿ノートなどがあります。|や|In my bag there are books, notebooks and so on.|と lists everything; や fits better with など (examples).
n5_kara|〜から／〜まで|から〜まで|N5|extent-limit|from-until|from; until|N|から,まで|2|N|0|any|any|Start and end of a span|n4_made_ni,n5_ni,n5_de|Start and end points: 9時から5時まで.|授業は9時から3時＿＿＿です。|まで|Classes are from 9 to 3.|までに is a deadline; fails because this is the end of a span.
n5_ka|〜か|かどうか|N5|other|question|question marker; or|plain-form|か|2|N|0|any|any|Also A か B (or)|n5_ne_yo,n5_mo,n5_ga_subj|Turns a sentence into a question: 学生ですか.|すみません、駅はどこです＿＿＿。|か|Excuse me, where is the station?|ね／よ confirm or assert; fails because どこ makes it a question.
n5_ne_yo|〜ね／〜よ|ね,よ,よね|N5|other|sentence-final|right? (ね) ／ you know (よ)|plain-form|ね,よ|1|N|0|any|any|ね = agreement; よ = new info|n5_ka,n5_mo,n5_no|ね seeks agreement; よ tells the listener something new: いい天気ですね／もう9時ですよ.|（二人で空を見ながら）今日は本当にいい天気です＿＿＿。|ね|(Both looking at the sky) It's really nice weather today, isn't it?|か asks for information; fails because both people can see the weather.
n5_tai|〜たい|たくない,たかった|N5|intention-will|want-to|want to (do) — speaker|V-masu-stem|なし|2|N|0|any|same|Speaker's own wish|n4_tagaru,n5_ga_hoshii,n5_masu|Speaker's desire to act; for others use たがる: 私は日本へ行きたい.|夏休みに、沖縄へ行き＿＿＿です。|たい|I want to go to Okinawa during summer vacation.|たがる is for other people; fails because the speaker is talking about themself.
n5_mashou|〜ましょう／〜ませんか|ましょうか|N5|request-permission|invitation|let's; won't you (invitation)|V-masu-stem|なし|3|N|0|any|any|ませんか invites; ましょう proposes|n4_you_vol,n5_nai,n5_te_kudasai|ませんか invites politely; ましょう proposes doing it together: 一緒に行きませんか／行きましょう.|「一緒に映画を見に行き＿＿＿。」「ええ、いいですね。」|ませんか|"Would you like to go see a movie together?" "Sure, sounds good."|(よ)う needs the volitional form (行こう); fails after the stem 行き.
n5_te_iru|〜ている|ています,てる|N5|other|ongoing-state|is doing; has done (state)|V-te|なし|2|N|0|any|any|Progress or resulting state|n4_te_aru,n4_te_oku,n4_te_miru|Action in progress, or a state that resulted: 今、雨が降っている／結婚している.|今、雨が降って＿＿＿。|いる|It's raining now.|てある needs a transitive verb done on purpose; fails with 降る.
n5_te_kudasai|〜てください|てくださいませんか|N5|request-permission|request|please do|V-te|なし|3|N|0|any|diff|Request to the listener|n5_naide_kudasai,n4_nasai,n4_te_shimau|Polite request: ここに名前を書いてください.|すみません、もう少しゆっくり話して＿＿＿。|ください|Excuse me, please speak a little more slowly.|ないでください needs the nai-form; fails after 話して.
n5_te_mo_ii|〜てもいい|てもいいですか,てもかまわない|N5|request-permission|permission|may; it's OK to|V-te|も|2|N|0|any|any|Question = asking permission|n5_te_kudasai,n4_nakute_mo_ii,n4_te_oku|Permission: 窓を開けてもいいですか.|暑いですね。窓を開けて＿＿＿ですか。|もいい|It's hot. May I open the window?|なくてもいい needs the nai-form; fails after 開けて.
n5_te_wa_ikenai|〜てはいけない|ちゃいけない,てはだめ|N5|request-permission|prohibition|must not|V-te|は|2|N|-|any|any|Rules|n5_te_mo_ii,n5_naide_kudasai,n5_te_kudasai|Prohibition by rule: ここでたばこを吸ってはいけません.|ここは病院ですから、大きい声で話して＿＿＿。|はいけません|This is a hospital, so you must not talk loudly.|てもいい gives permission; fails because a hospital forbids loud talking.
n5_naide_kudasai|〜ないでください|ないで|N5|request-permission|negative-request|please don't|V-nai|で|3|N|-|any|diff|Polite request not to|n5_te_kudasai,n5_te_wa_ikenai,n4_nasai|Polite negative request: ここに車を止めないでください.|ここでたばこを吸わ＿＿＿。|ないでください|Please don't smoke here.|てください needs the te-form (吸って); fails after 吸わ.
n5_te_kara|〜てから|てからでないと|N5|time|after|after doing (then)|V-te|から|2|N|0|any|same|Sequence: X first|n5_ato_de,n5_mae_ni,n5_nagara|Sequence: do X, then Y: 手を洗ってから食べる.|手を洗って＿＿＿、ご飯を食べましょう。|から|Let's wash our hands and then eat.|後で needs V-ta (洗った後で); fails after 洗って.
n5_mae_ni|〜前に|前は|N5|time|before|before|V-dict,N+の|に|2|N|0|any|any|Verb always dictionary form|n5_ato_de,n5_te_kara,n5_nagara|Before an action: 寝る前に歯をみがく／食事の前に.|寝る＿＿＿、歯をみがきます。|前に|I brush my teeth before going to bed.|後で needs V-ta; fails after the dictionary form 寝る.
n5_ato_de|〜後で|後,後に|N5|time|after|after|V-ta,N+の|で|2|N|0|any|any|Verb always past form|n5_mae_ni,n5_te_kara,n5_nagara|After an event: 授業の後で／食べた後で.|授業が終わった＿＿＿、図書館へ行きます。|後で|After class ends, I'll go to the library.|前に needs the dictionary form; fails after 終わった.
n5_toki|〜とき|時,ときに,ときは|N5|time|when|when; at the time|V-plain,N+の,i-adj,na-adj+な|なし|2|N|0|any|any|Verb tense matters|n4_aida_ni,n5_nagara,n5_mae_ni|When something happens: 子どものとき／日本へ行くとき.|子ども＿＿＿、よく川で泳ぎました。|のとき|When I was a child, I often swam in the river.|前に would mean "before being a child"; とき marks the time.
n5_nagara|〜ながら|ながらも|N5|time|simultaneous|while doing (same person)|V-masu-stem|なし|2|N|0|any|same|Main action comes last|n5_te_kara,n5_mae_ni,n5_tari_tari|Two actions at once by one person: 音楽を聞きながら勉強する.|音楽を聞き＿＿＿、勉強します。|ながら|I study while listening to music.|てから is a sequence; fails after the stem 聞き.
n5_tari_tari|〜たり〜たり|たりする|N5|example-listing|example-actions|do things like A and B|V-ta|たり|2|N|0|any|any|Ends with する|n5_te_kara,n5_nagara,n5_to|Examples of activities: 週末は掃除をしたり、買い物をしたりします.|週末は、本を読ん＿＿＿、映画を見＿＿＿します。|だり…たり|On weekends I do things like read books and watch movies.|ながら is simultaneous; fails because the second verb has たり.
n5_koto_ga_aru|〜たことがある|たことがない|N5|other|experience|have done (before, experience)|V-ta|こと,が|2|N|0|any|any|Verb in past form|n4_koto_ga_dekiru,n4_koto_ni_suru,n5_tai|Life experience: 富士山に登ったことがある.|私は一度、富士山に登った＿＿＿。|ことがあります|I have climbed Mount Fuji once.|ことができる needs the dictionary form; fails after 登った.
n5_hou_ga_ii|〜たほうがいい|ないほうがいい|N5|request-permission|advice|you had better|V-ta,V-nai|ほう,が|2|N|0|any|diff|Advice uses V-ta|n4_nakereba_naranai,n5_te_mo_ii,n5_tai|Strong advice: 早く寝たほうがいい.|熱があるなら、今日は早く寝た＿＿＿よ。|ほうがいい|If you have a fever, you'd better go to bed early today.|なければならない needs the nai-form; fails after 寝た.
n5_yori|〜より|よりも|N5|comparison|than|than|N|より|2|N|0|any|any|X は Y より 〜|n5_hou_ga,n5_ichiban,n5_kara|Marks what is compared against: 東京は大阪より大きい.|東京は大阪＿＿＿大きいです。|より|Tokyo is bigger than Osaka.|のほうが marks the winner, not the comparison point.
n5_hou_ga|〜のほうが|ほうが|N5|comparison|more|X is more…|N,plain-form|ほう,が|2|N|0|any|any|Often 〜より〜のほうが|n5_yori,n5_ichiban,n5_de|Marks which one is more: 犬より猫のほうが好き.|「肉と魚と、どちらが好きですか。」「魚＿＿＿好きです。」|のほうが|"Which do you like better, meat or fish?" "I like fish better."|より marks the loser; 魚より好き would mean you like something else more than fish.
n5_ichiban|〜で一番|の中で一番|N5|comparison|superlative|the most (among)|N|で|2|N|0|any|any|Range + で一番|n5_hou_ga,n5_yori,n5_ni|Superlative within a range: クラスで一番背が高い.|田中さんはクラス＿＿＿背が高いです。|で一番|Mr. Tanaka is the tallest in the class.|より needs one other item; fails with クラス (a group).
n5_ga_hoshii|〜がほしい|がほしくない|N5|intention-will|want-thing|want (a thing)|N|が|2|N|0|any|same|Speaker's own wish|n5_tai,n4_te_hoshii,n4_tagaru|Want an object; for actions use たい: 新しいパソコンがほしい.|誕生日には、新しい自転車＿＿＿。|がほしいです|For my birthday, I want a new bicycle.|たい attaches to verbs; fails after the noun 自転車.
n5_sugiru|〜すぎる|すぎ|N5|extent-limit|excess|too (much)|V-masu-stem,i-adj-stem,na-adj|なし|2|N|-|any|any|i-adj drops い: 高すぎる|n5_yasui,n5_ni_naru,n5_tai|Excess, usually bad: 食べすぎた／このかばんは高すぎる.|このかばんは高＿＿＿て、買えません。|すぎ|This bag is too expensive; I can't buy it.|やすい means "easy to"; 高やすい doesn't exist.
n5_yasui|〜やすい／〜にくい|やすい,にくい|N5|extent-limit|ease|easy to ／ hard to (do)|V-masu-stem|なし|2|N|0|any|any|Conjugates like an i-adj|n5_sugiru,n5_nagara,n5_masu|How easy an action is: この本は読みやすい／このペンは書きにくい.|この辞書は字が大きくて、読み＿＿＿です。|やすい|This dictionary has big letters, so it's easy to read.|すぎる means "too much"; fails because big letters make reading easier.
n5_ni_naru|〜になる／〜くなる|ようになる|N5|tendency-change|become|become|N,na-adj,i-adj-ku|に|2|N|0|any|any|Natural change|n5_ni_suru,n4_you_ni_naru,n5_desu|Change of state: 医者になる／寒くなった.|春になって、だんだん暖かく＿＿＿。|なりました|Spring came, and it gradually got warmer.|〜くする means someone makes it so; fails because weather changes by itself.
n5_ni_suru|〜にする／〜くする|ことにする|N5|intention-will|decide-make|decide on; make (it) X|N,i-adj-ku|に|2|N|0|will_ok|same|Speaker's choice|n5_ni_naru,n4_koto_ni_suru,n5_tai|Choosing, or changing something on purpose: コーヒーにします／部屋を明るくする.|「何を飲みますか。」「私はコーヒー＿＿＿。」|にします|"What will you drink?" "I'll have coffee."|になる is a natural change; fails because this is a choice.
n5_dake|〜だけ|だけで,だけしか|N5|extent-limit|only|only; just|N,V-dict|だけ|2|N|0|any|any|Works with positive verbs|n5_shika_nai,n5_mo,n5_ya|A limit: 一つだけ／見るだけ. しか needs a negative.|お金が少ししかないので、一つ＿＿＿買いました。|だけ|I only had a little money, so I bought just one.|しか needs a negative verb (一つしか買わなかった); fails with 買いました.
n5_shika_nai|〜しか〜ない|しかありません|N5|extent-limit|only-negative|only; nothing but (with negative)|N,number|しか|2|N|-|any|any|Verb must be negative|n5_dake,n5_ya,n5_wo|Stresses "only, not enough": 百円しかない.|財布の中に、百円＿＿＿あり＿＿＿。|しか…ません|I only have 100 yen in my wallet.|だけ goes with a positive verb; fails with ありません.
n5_to_omou|〜と思う|と思います,と思っている|N5|possibility-judgment|opinion|I think (that)|plain-form|と|2|N|0|any|same|Plain form before と|n5_desu,n5_masu,n5_tai|Speaker's opinion or guess: 明日は雨が降ると思います.|明日は雨が降る＿＿＿。|と思います|I think it will rain tomorrow.|です can't follow a verb; fails after 降る.
n5_deshou|〜でしょう|だろう,でしょうか|N5|conjecture-hearsay|probably|probably; right? (polite)|plain-form|なし|3|N|0|any|any|Weather forecasts|n5_desu,n5_masu,n5_tai|Polite guess, or confirmation: 明日は晴れるでしょう.|（天気予報）明日は全国的に晴れる＿＿＿。|でしょう|(Weather forecast) Tomorrow it will probably be sunny nationwide.|です can't follow a verb; fails after 晴れる.
n5_ga_but|〜が／〜けど|けれども,けど|N5|contrast|but|but; although|plain-form|が,けど|2|N|0|any|any|が formal, けど casual|n4_noni,n5_kara_reason,n5_to|Simple contrast; also softens: 高いですが、おいしいです／すみませんが….|この店は高いです＿＿＿、とてもおいしいです。|が|This shop is expensive, but very tasty.|から gives a reason; fails because the two clauses contrast.
n5_kara_reason|〜から（理由）|からです|N5|cause|reason|because (direct)|plain-form|から|2|N|0|any|any|OK with commands and requests|n5_ga_but,n5_to,n5_mo|Direct reason; natural with commands and invitations: もう遅いから、帰ろう.|もう遅いです＿＿＿、早く帰りましょう。|から|It's already late, so let's go home.|が means "but"; fails because the clause gives a reason.
n5_agemasu|〜あげる／〜もらう／〜くれる|やる,さしあげる,くださる,いただく|N5|giving-receiving|give-receive|give; receive; be given|N|に,を|2|N|0|any|any|くれる = toward me／my side|n4_te_ageru,n4_te_kureru,n4_te_morau|あげる = I give away; くれる = someone gives to me; もらう = I receive: 友達がくれた本.|友達が私に誕生日のプレゼントを＿＿＿。|くれました|My friend gave me a birthday present.|あげる is giving outward; fails because the friend gives to me.
n5_nakereba|〜なければならない|なければいけない,なきゃ|N5|obligation|must|must; have to|V-nai|ければ|2|N|0|any|any|Obligation|n5_te_mo_ii,n5_te_wa_ikenai,n5_tai|Obligation: 明日までにレポートを出さなければならない.|明日までに、レポートを出さ＿＿＿。|なければなりません|I have to hand in the report by tomorrow.|てもいい needs the te-form; fails after 出さ.
n4_aida_ni|〜間に|間,間は|N4|time|during|during; while (something happens within a span)|V-dict,V-te,N+の|に|2|N|0|any|any|間 = whole span; 間に = a point within|n5_mae_ni,n5_nagara,n5_te_kara|Something happens within a period: 留守の間に泥棒が入った.|私が出かけている＿＿＿、母が部屋を掃除してくれた。|間に|While I was out, my mother cleaned my room.|ながら needs one person doing two things; fails because the subjects differ.
n4_te_kara|〜てから|てからずっと|N4|time|since|since; after (starting point)|V-te|から|2|N|0|any|any|Also "since (a past point)"|n5_ato_de,n5_mae_ni,n5_nagara|Starting point of a state: 日本に来てから三年になる.|日本に来て＿＿＿、もう三年になります。|から|It's been three years since I came to Japan.|後で needs V-ta (来た後で); fails after 来て.
n4_mae_ni|〜前に|前から|N4|time|before-ago|before; (time amount) ago|V-dict,N+の,number|に|2|N|0|any|any|三年前に = three years ago|n5_ato_de,n5_te_kara,n4_aida_ni|After a time amount it means "ago": 三年前に日本へ来た.|三年＿＿＿、日本へ来ました。|前に|I came to Japan three years ago.|後で marks "after an event"; fails because 三年 + 前 means "ago".
n4_nagara|〜ながら|ながらも|N4|time|simultaneous|while doing|V-masu-stem|なし|2|N|0|any|same|Main action last|n5_te_kara,n4_aida_ni,n5_tari_tari|Two actions at once: テレビを見ながらご飯を食べる.|スマホを使い＿＿＿運転してはいけません。|ながら|You must not drive while using your phone.|間に needs V-dict or V-te; fails after the stem 使い.
n4_tara_1|〜たら|たら〜た|N4|condition|if-when|if; when (once X happens)|V-ta,i-adj,na-adj,N|たら|2|N|0|will_ok|any|X happens first|n4_ba,n4_nara,n4_to|Most flexible condition; the main clause can be a request: 駅に着いたら電話してください.|駅に着い＿＿＿、電話してください。|たら|When you get to the station, please call me.|と can't take a request in the main clause.
n4_ba|〜ば|ければ|N4|condition|if-general|if (the condition needed)|V-ba,i-adj-ba|ば|2|N|0|any|any|Focus on the condition|n4_tara_1,n4_nara,n4_to|Condition needed for a result: 春になれば暖かくなる／安ければ買う.|このボタンを押せ＿＿＿、ドアが開きます。|ば|If you press this button, the door opens.|と follows V-dict (押すと); fails after 押せ.
n4_nara|〜なら|のなら|N4|condition|if-given|if (that's the case); if you're going to|plain-form|なら|2|N|0|will_ok|any|Advice on the listener's topic|n4_tara_1,n4_ba,n4_to|Picks up what the listener said and gives advice: 京都へ行くなら、春がいい.|「来月、京都へ行きます。」「京都へ行く＿＿＿、金閣寺を見たほうがいいですよ。」|なら|"I'm going to Kyoto next month." "If you're going to Kyoto, you should see Kinkakuji."|と can't take advice in the main clause; たら would mean "after arriving".
n4_to|〜と（条件）|と|N4|condition|natural-result|if; whenever (natural result)|V-dict,V-nai,i-adj|と|2|N|0|no_will|any|No requests or volition after|n4_tara_1,n4_ba,n4_temo|Automatic or habitual result, directions: 春になると桜が咲く／右に曲がると駅がある.|この道をまっすぐ行く＿＿＿、右に駅があります。|と|If you go straight along this road, the station is on the right.|ば needs the ば-form (行けば); fails after 行く.
n4_temo|〜ても|でも|N4|concession|even-if|even if; even though|V-te,i-adj-ku,na-adj,N|も|2|N|0|any|any|Result doesn't change|n4_to,n4_noni,n4_node|The result stays the same despite X: 雨が降っても行く.|雨が降っ＿＿＿、試合は行います。|ても|Even if it rains, the match will go ahead.|のに needs the plain form (降るのに); fails after 降っ.
n4_noni|〜のに|のに|N4|concession|although-emotion|although (with disappointment)|plain-form(na-adj/N+な)|のに|2|N|-|emotion_eval|any|Main clause: a fact, not a request|n4_temo,n4_node,n4_to|Unexpected result with complaint or regret: 約束したのに来なかった.|一生懸命勉強した＿＿＿、試験に落ちてしまった。|のに|Even though I studied hard, I failed the exam.|ので gives a reason; fails because failing is unexpected.
n4_node|〜ので|んで|N4|cause|objective-reason|because (objective, polite)|plain-form(na-adj/N+な)|ので|2|N|0|any|any|Softer; good for excuses|n4_noni,n4_temo,n5_ga_but|Objective reason, polite in requests and excuses: 熱があるので、休ませてください.|頭が痛い＿＿＿、今日は早く帰らせてください。|ので|I have a headache, so please let me go home early today.|のに means "although"; fails because the headache is the reason.
n4_kara|〜から（理由）|からだ|N4|cause|subjective-reason|because (direct, subjective)|plain-form|から|2|N|0|any|any|Stronger, direct|n4_noni,n4_temo,n4_to|Direct reason; natural with blunt commands: 危ないから、入るな.|危ない＿＿＿、この川で泳ぐな。|から|It's dangerous, so don't swim in this river.|ので sounds out of place before a blunt command like 泳ぐな.
n4_tame_ni|〜ために|ため|N4|purpose|purpose|in order to; for|V-dict,N+の|ため,に|2|N|0|will_ok|same|Volitional verb, same subject|n4_you_ni_purpose,n4_node,n4_noni|Purpose with a volitional verb: 日本の大学に入るために勉強している.|日本の大学に入る＿＿＿、毎日日本語を勉強しています。|ために|I study Japanese every day in order to enter a Japanese university.|ように needs a non-volitional or potential verb (入れるように).
n4_you_ni_purpose|〜ように（目的）|ないように|N4|purpose|so-that|so that (a goal you can't directly control)|V-dict,V-nai,V-potential|ように|2|N|0|will_ok|any|Potential or ない verbs|n4_tame_ni,n4_you_ni_suru,n4_node|Goal that isn't directly controllable: 忘れないようにメモする／聞こえるように話す.|後ろの人にも聞こえる＿＿＿、大きな声で話してください。|ように|Please speak loudly so that the people at the back can hear.|ために needs a volitional verb; 聞こえる is not volitional.
n4_koto_ni_suru|〜ことにする|ことにした,ことにしている|N4|intention-will|decide|decide to (my decision)|V-dict,V-nai|こと,に|2|N|0|will_ok|same|Speaker's own decision|n4_koto_ni_naru,n4_tsumori,n4_yotei|Personal decision: 来年留学することにしました.|いろいろ考えて、来年日本へ留学する＿＿＿しました。|ことに|After much thought, I decided to study in Japan next year.|ことになる is decided by others; fails before しました.
n4_koto_ni_naru|〜ことになる|ことになった,ことになっている|N4|result|decided-for-me|it has been decided (that)|V-dict,V-nai|こと,に|2|N|0|any|any|Decision by others or circumstances|n4_koto_ni_suru,n4_tsumori,n4_hazu|Outcome decided by others: 来月から大阪で働くことになりました.|会社の命令で、来月から大阪で働く＿＿＿なりました。|ことに|By company order, I'll be working in Osaka from next month.|ことにする is your own choice; fails before なりました.
n4_you_ni_suru|〜ようにする|ようにしている|N4|intention-will|make-effort|make an effort to; make a point of|V-dict,V-nai|よう,に|2|N|0|will_ok|same|Habit: ようにしている|n4_you_ni_naru,n4_tsumori,n4_yotei|Ongoing effort toward a habit: 毎日野菜を食べるようにしている.|健康のために、毎日歩く＿＿＿しています。|ように|For my health, I make a point of walking every day.|ようになる is a change that happened; fails before しています.
n4_you_ni_naru|〜ようになる|なくなる|N4|tendency-change|come-to|come to (do); become able to|V-dict,V-potential|よう,に|2|N|0|any|any|Gradual change|n4_you_ni_suru,n4_koto_ni_naru,n5_ni_naru|Change in ability or habit: 日本語が話せるようになった.|毎日練習して、日本語が話せる＿＿＿なりました。|ように|By practicing every day, I became able to speak Japanese.|ことになる is a decision; fails because this is a change in ability.
n4_koto_ga_dekiru|〜ことができる|ことができない|N4|possibility-judgment|ability|can (do); be able to|V-dict|こと,が|3|N|0|any|any|A bit more formal than potential|n5_koto_ga_aru,n4_potential,n4_ka_dou_ka|Ability or possibility: ピアノを弾くことができる.|この図書館では、本を三冊まで借りる＿＿＿。|ことができます|At this library you can borrow up to three books.|たことがある needs V-ta; fails after 借りる.
n4_potential|〜(ら)れる（可能）|える,られる,できる|N4|possibility-judgment|potential|can (potential form)|V-potential|が|2|N|0|any|any|Object often takes が|n4_passive,n4_causative,n4_te_aru|Potential verb form: 漢字が読める／刺身が食べられる.|私は漢字が少し＿＿＿。|読めます|I can read a little kanji.|読まれます is passive (be read); fails because I am the one who can read.
n4_souda_1|〜そうだ（様態）|そうな,そうに|N4|appearance|looks-like|looks (like); about to|V-masu-stem,i-adj-stem,na-adj|なし|2|N|0|any|any|Based on what you see|n4_souda_2,n4_you_da,n4_rashii|Visual impression, or something about to happen: おいしそう／雨が降りそうだ.|このケーキ、とてもおいし＿＿＿ですね。|そう|This cake looks really delicious.|Hearsay そうだ needs the plain form (おいしいそうだ); fails after the stem おいし.
n4_souda_2|〜そうだ（伝聞）|そうです|N4|conjecture-hearsay|hearsay|I heard that|plain-form|なし|2|N|0|any|any|Plain form + そうだ|n4_souda_1,n5_tai,n4_tsumori|Reporting information: 天気予報によると、明日は雪だそうだ.|ニュースによると、明日は雪が降る＿＿＿。|そうです|According to the news, it's going to snow tomorrow.|"Looks like" そうだ needs the stem (降りそう); fails after 降る.
n4_you_da|〜ようだ／〜みたいだ|ような,ように,みたいな|N4|appearance|seems|seems; looks like (judgment)|plain-form(na-adj/N+な),N+の|よう|2|N|0|any|any|Judgment from evidence|n4_souda_1,n4_tsumori,n5_tai|The speaker's judgment from evidence, or a comparison: だれもいないようだ／夢のようだ.|電気が消えている。だれもいない＿＿＿。|ようだ|The lights are off. It seems no one is here.|"Looks like" そうだ would need いなさそう; fails after いない.
n4_hazu|〜はずだ|はずがない|N4|possibility-judgment|expectation|should be; is expected to|plain-form(na-adj/N+な),N+の|はず|2|N|0|any|any|Based on facts or logic|n4_tsumori,n5_tai,n4_tagaru|Confident expectation from facts: 彼は今日来るはずだ (he said so).|田中さんは昨日「行く」と言っていたから、今日来る＿＿＿です。|はず|Mr. Tanaka said "I'll go" yesterday, so he should come today.|つもり is your own intention; fails because this is about someone else.
n4_kamoshirenai|〜かもしれない|かも,かもしれません|N4|possibility-judgment|might|might; may|plain-form|なし|2|N|0|any|any|Low certainty|n4_tsumori,n5_tai,n4_tagaru|A possibility, low certainty: 午後は雨が降るかもしれない.|空が暗くなってきた。午後は雨が降る＿＿＿。|かもしれない|The sky is getting dark. It might rain in the afternoon.|つもり is a person's intention; rain has no intention.
n4_darou|〜だろう|でしょう,だろうか|N4|conjecture-hearsay|probably|probably (plain)|plain-form|なし|1|N|0|any|any|Plain version of でしょう|n5_desu,n5_masu,n4_tsumori|Plain guess, common in writing and men's speech: 明日は晴れるだろう.|あの雲を見ると、明日は晴れる＿＿＿。|だろう|Looking at those clouds, it'll probably be sunny tomorrow.|です can't follow a verb; fails after 晴れる.
n4_deshouka|〜でしょうか|でしょうか|N4|other|polite-question|polite question; I wonder|plain-form|か|3|N|0|any|any|Softer than ですか|n4_ka_dou_ka,n5_ne_yo,n5_mo|Polite, soft question: すみません、駅はどちらでしょうか.|すみません、郵便局はどちら＿＿＿。|でしょうか|Excuse me, which way is the post office?|かどうか is for yes／no questions inside a sentence; fails after どちら.
n4_tsumori|〜つもり|つもりだ,つもりです|N4|intention-will|intend|intend to; plan to|V-dict,V-nai|つもり|2|N|0|will_ok|same|Speaker's own plan|n4_hazu,n4_you_vol,n5_tai|Personal intention: 来年、日本へ行くつもりだ.|卒業したら、日本の会社で働く＿＿＿です。|つもり|After graduating, I intend to work at a Japanese company.|はず is an expectation about facts, not your own intention.
n4_nai_tsumori|〜ないつもり|つもりはない|N4|intention-will|intend-not|intend not to|V-nai|つもり|2|N|0|will_ok|same|Decision not to|n4_tsumori,n4_hazu,n4_kamoshirenai|Decision not to do something: 今日はお酒を飲まないつもりだ.|明日は試験だから、今夜は遊ば＿＿＿です。|ないつもり|The exam is tomorrow, so I don't intend to go out tonight.|つもり alone needs V-dict (遊ぶつもり); fails after 遊ば.
n4_yotei|〜予定|予定だ,予定です|N4|intention-will|schedule|be scheduled to; plan to|V-dict,N+の|なし|3|N|0|any|any|Fixed schedule|n4_tsumori,n5_tai,n4_tagaru|A fixed, scheduled plan: 会議は三時に始まる予定です.|飛行機は午後三時に到着する＿＿＿です。|予定|The plane is scheduled to arrive at 3 p.m.|つもり is a person's intention; a plane can't intend.
n4_te_ageru|〜てあげる|てやる,てさしあげる|N4|giving-receiving|do-for-other|do (something) for someone|V-te|なし|2|N|0|any|any|Speaker → other|n4_te_kureru,n4_te_hoshii,n5_te_kudasai|A favor going outward: 弟に宿題を教えてあげた.|私は弟に宿題を教えて＿＿＿。|あげました|I helped my little brother with his homework.|てくれる is a favor toward me; fails because I'm the giver.
n4_te_kureru|〜てくれる|てくださる|N4|giving-receiving|done-for-me|someone does (something) for me|V-te|なし|2|N|0|any|diff|Other → speaker|n4_te_ageru,n4_te_hoshii,n4_te_morau|A favor toward me or my side: 友達が駅まで送ってくれた.|友達が私を駅まで車で送って＿＿＿。|くれました|My friend drove me to the station.|てあげる means I do it for someone; fails because the friend is the subject.
n4_te_morau|〜てもらう|ていただく|N4|giving-receiving|receive-favor|have someone do (for me)|V-te|に|2|N|0|any|same|Receiver = subject; giver takes に|n4_te_kureru,n4_te_hoshii,n5_te_kudasai|Receiving a favor, with me as the subject: 先輩に宿題を手伝ってもらった.|私は先輩に宿題を手伝って＿＿＿。|もらいました|I had my senior help me with my homework.|てくれる takes the giver as subject (先輩が); fails with 先輩に.
n4_te_itadaku|〜ていただく|ていただけませんか|N4|keigo|humble-receive|humbly receive a favor; (request) could you|V-te|に|3|N|0|any|same|Humble てもらう|n4_te_hoshii,n4_te_ageru,n4_te_shimau|Humble receiving; ていただけませんか is a very polite request.|すみませんが、この書類を見て＿＿＿か。|いただけません|Excuse me, could you look at this document?|てあげる offers a favor; fails because you are asking for one.
n4_passive|〜(ら)れる（受身）|れる,られる|N4|other|passive|passive; suffering passive|V-passive|に|2|N|-|any|any|Agent takes に|n4_causative,n4_potential,n4_te_ageru|Passive, often for unwelcome events: 雨に降られた／先生にほめられた.|子どものとき、よく母に＿＿＿。|しかられました|As a child, I was often scolded by my mother.|Causative (しからせる) would mean I made someone scold; fails because I received it.
n4_causative|〜(さ)せる|させてください|N4|other|causative|make／let (someone) do|V-causative|に,を|2|N|0|any|diff|Causee takes に／を|n4_passive,n4_potential,n4_te_hoshii|Make or let someone do: 子どもに野菜を食べさせる／休ませてください.|母は毎日、弟に野菜を食べ＿＿＿。|させます|My mother makes my little brother eat vegetables every day.|The passive (られる) would mean the mother is affected; fails because she makes him eat.
n4_te_aru|〜てある|てあります|N4|other|prepared-state|has been done (a state left on purpose)|V-te|が|2|N|0|any|any|Transitive verb; object takes が|n5_te_iru,n4_te_oku,n4_te_shimau|A state left by someone's deliberate action: 窓が開けてある.|会議の前に、いすが並べて＿＿＿。|あります|The chairs have been set out before the meeting.|ている can't follow a transitive verb with が; fails after いすが並べて.
n4_te_oku|〜ておく|とく|N4|other|in-advance|do in advance; leave as is|V-te|なし|2|N|0|will_ok|same|Preparation for later|n4_te_aru,n4_te_shimau,n4_te_hoshii|Preparation: 旅行の前にホテルを予約しておく. Also "leave as is": 窓を開けておいて.|旅行の前に、ホテルを予約して＿＿＿。|おきます|I'll book a hotel before the trip.|てしまう is completion or regret; fails because 前に signals preparation.
n4_te_shimau|〜てしまう|ちゃう,じゃう|N4|other|completion-regret|end up doing; finish (regret)|V-te|なし|2|N|-|any|any|Often regret|n4_te_oku,n4_te_aru,n4_te_miru|Completion or regret: 財布を忘れてしまった.|電車の中に、かさを忘れて＿＿＿。|しまいました|I left my umbrella on the train (oops).|ておく is deliberate preparation; nobody forgets on purpose.
n4_te_miru|〜てみる|てみたい,てみてください|N4|other|try|try doing (and see)|V-te|なし|2|N|0|any|any|An experiment|n4_te_aru,n4_te_hoshii,n5_te_kudasai|Try something to see how it is: 一度着てみてください.|このくつ、ちょっとはいて＿＿＿もいいですか。|みて|May I try these shoes on?|てある describes a state; fails because you want to test the fit.
n4_te_iku|〜ていく／〜てくる|ていった,てきた|N4|tendency-change|direction-change|go on (from now) ／ has come to (until now)|V-te|なし|2|N|0|any|any|てくる = up to now; ていく = from now on|n4_te_oku,n4_te_aru,n4_te_hoshii|Change over time: 寒くなってきた (has gotten) ／ 人口は減っていく (will keep falling).|最近、だんだん寒くなって＿＿＿ね。|きました|It's gotten colder lately, hasn't it?|ておく is preparation; fails because the weather changes by itself.
n4_te_iru|〜ている（進行）|ているところだ|N4|other|in-progress|be doing (in progress)|V-te|なし|2|N|0|any|any|Action verbs = progress|n4_te_aru,n4_te_oku,n4_te_shimau|An action in progress: 今、ご飯を食べている.|「もしもし、今何をしていますか。」「今、テレビを見て＿＿＿。」|います|"Hello, what are you doing now?" "I'm watching TV."|てある needs が and a prepared state; fails for an action in progress.
n4_nakereba_naranai|〜なければならない|なければいけない,なくてはならない,なきゃ|N4|obligation|must|must; have to|V-nai|ければ|2|N|0|any|any|Rules, necessity|n4_hou_ga_ii,n5_tai,n4_nasai|Obligation from rules or necessity: 学生は制服を着なければならない.|日本では、家に入るとき、くつを脱が＿＿＿。|なければなりません|In Japan, you have to take off your shoes when you enter a house.|ほうがいい needs V-ta or V-nai (脱いだほうがいい); fails after 脱が.
n4_nakute_mo_ii|〜なくてもいい|なくてもかまわない|N4|request-permission|no-need|don't have to|V-nai|も|2|N|0|any|any|No obligation|n4_nakereba_naranai,n5_te_wa_ikenai,n5_te_mo_ii|No obligation: 明日は来なくてもいいです.|明日は休みだから、学校へ行か＿＿＿。|なくてもいいです|Tomorrow is a holiday, so you don't have to go to school.|なければならない fails because a holiday means no obligation.
n4_hou_ga_ii|〜ほうがいい|たほうがいい,ないほうがいい|N4|request-permission|advice|had better|V-dict,V-ta,V-nai|ほう,が|2|N|0|any|diff|Negative advice: ないほうがいい|n4_nakereba_naranai,n4_tara_dou,n4_nakute_mo_ii|Advice; negative advice uses ない: 夜遅く一人で歩かないほうがいい.|夜遅く、一人で歩かない＿＿＿よ。|ほうがいい|You'd better not walk alone late at night.|たらどう needs V-ta; fails after 歩かない.
n4_nasai|〜なさい|なさい|N4|request-permission|command|do (command to a child or junior)|V-masu-stem|なし|2|N|0|any|diff|Parent or teacher to child|n5_te_kudasai,n4_te_hoshii,n4_te_oku|Gentle command from a superior: 早く起きなさい.|（母が子どもに）寝る前に、ちゃんと歯をみがき＿＿＿。|なさい|(Mother to child) Brush your teeth properly before bed.|てください needs the te-form (みがいて); fails after みがき.
n4_te_hoshii|〜てほしい|てもらいたい|N4|request-permission|want-you-to|want (someone) to do|V-te|に|2|N|0|any|diff|Someone else's action|n5_tai,n4_tagaru,n5_ga_hoshii|Wanting someone else to act: 母に早く元気になってほしい.|母には、いつまでも元気でいて＿＿＿。|ほしい|I want my mother to stay healthy forever.|たい is for your own action; fails because 母に marks someone else.
n4_tagaru|〜たがる|たがっている|N4|intention-will|third-person-want|(someone else) wants to|V-masu-stem|なし|2|N|0|any|third_person_only|Usually たがっている|n5_tai,n4_te_hoshii,n4_garu|Someone else's visible desire: 弟はゲームを買いたがっている.|弟は新しいゲームを買い＿＿＿います。|たがって|My little brother wants to buy a new game.|たい is for the speaker; fails because the subject is the brother.
n4_garu|〜がる|がっている,がり|N4|appearance|third-person-feeling|(someone else) shows a feeling|i-adj-stem,na-adj|なし|2|N|0|any|third_person_only|Other people's feelings|n4_tagaru,n4_souda_1,n5_tai|Someone else's visible emotion: 妹は犬を怖がる／子どもが寂しがっている.|妹は暗い所を怖＿＿＿。|がります|My little sister is scared of dark places.|そう describes looks (怖そう) and can't take を; fails after 暗い所を.
n4_sugiru|〜すぎる|すぎ|N4|extent-limit|excess|too much|V-masu-stem,i-adj-stem,na-adj|なし|2|N|-|any|any|Also a noun: 飲みすぎ|n4_hajimeru,n4_garu,n4_nasai|Excess, usually with a bad result: 昨日飲みすぎて頭が痛い.|昨日お酒を飲み＿＿＿、今朝は頭が痛い。|すぎて|I drank too much yesterday, so my head hurts this morning.|始める means "start"; it doesn't explain the headache.
n4_hajimeru|〜始める／〜終わる／〜続ける|はじめる,おわる,つづける|N4|time|aspect|begin; finish; keep doing|V-masu-stem|なし|2|N|0|any|any|Aspect verbs|n4_sugiru,n4_te_shimau,n4_tagaru|Start, finish or continue an action: 雨が降り始めた／読み終わった.|この本は、昨日やっと読み＿＿＿。|終わりました|I finally finished reading this book yesterday.|すぎる means "too much"; fails with やっと (completion).
n4_made_ni|〜までに|までには|N4|time|deadline|by (a deadline)|N,V-dict|までに|2|N|0|will_ok|any|One action before the deadline|n5_de,n5_wo,n4_aida_ni|Deadline for a one-time action: 金曜日までに出してください.|レポートは金曜日＿＿＿出してください。|までに|Please hand in the report by Friday.|まで alone is a continuous span (until); fails with a one-time action like 出す.
n4_ka_dou_ka|〜かどうか|か|N4|other|whether|whether or not|plain-form|か|2|N|0|any|any|Embedded yes／no question|n4_to_iu,n4_deshouka,n4_nara|A yes／no question inside a sentence: 明日来るかどうか分からない.|彼が明日来る＿＿＿、まだ分かりません。|かどうか|I don't know yet whether he'll come tomorrow.|という quotes known content; fails before 分かりません.
n4_to_iu|〜という|というN,って|N4|topic-regarding|called|called; named; that says|plain-form,N|と|2|N|0|any|any|Names and content|n4_ka_dou_ka,n5_to,n5_de|Gives a name or the content of a noun: 「さくら」という店／彼が来るという話.|これは「さくら」＿＿＿花です。|という|This is a flower called "sakura".|と alone lists items; fails because 「さくら」 is a name.
n4_tokoro_da|〜ところだ|ているところだ,たところだ|N4|time|aspect-point|about to (V-dict) ／ in the middle (V-ている) ／ just did (V-た)|V-dict,V-te,V-ta|ところ|2|N|0|any|any|The form before ところ sets the timing|n4_bakari,n4_aida_ni,n4_made_ni|The exact point in an action: 今から出かけるところだ／今食べているところだ.|「もしもし、今いいですか。」「すみません、今から出かける＿＿＿なんです。」|ところ|"Hello, is now OK?" "Sorry, I'm just about to go out."|たばかり needs V-ta; fails after 出かける.
n4_bakari|〜たばかり|たばかりだ,たばかりの|N4|time|just-done|have just done (it feels recent)|V-ta|ばかり|2|N|0|any|any|Feels recent, even months|n4_tokoro_da,n5_koto_ga_aru,n4_te_shimau|Recent from the speaker's feeling, even a month ago: 先月日本に来たばかりです.|先月日本に来た＿＿＿なので、まだ日本語が下手です。|ばかり|I only came to Japan last month, so my Japanese is still poor.|たところ means "just this moment"; fails with 先月 (a month ago).
n4_nado|〜など／〜なんか|なんて|N4|example-listing|examples|such as; things like|N|など|2|N|0|any|any|なんか is casual|n5_ya,n5_to,n4_to_iu|Gives examples, or modestly downplays: すしや天ぷらなど／私なんか.|日本では、すしや天ぷら＿＿＿を食べました。|など|In Japan I ate things like sushi and tempura.|と lists everything and can't come before を here; など closes the example list.
n4_tara_dou|〜たらどう|たらどうですか,たらいかがですか|N4|request-permission|suggestion|how about doing|V-ta|たら|2|N|0|any|diff|Suggestion to the listener|n4_hou_ga_ii,n5_mashou,n4_nasai|Casual suggestion: 少し休んだらどう？／医者に行ったらどうですか.|顔色が悪いですよ。少し休んだら＿＿＿。|どうですか|You look pale. Why don't you rest a little?|ほうがいい needs V-ta without ら (休んだほうがいい); fails after 休んだら.
n4_naide|〜ないで|ずに|N4|other|without|without doing; instead of doing|V-nai|で|2|N|0|any|same|How the main action was done|n4_nakute_mo_ii,n5_te_kara,n5_mae_ni|Doing Y without X: 朝ご飯を食べないで学校へ行った.|今朝は時間がなくて、朝ご飯を食べ＿＿＿家を出た。|ないで|I had no time this morning, so I left home without eating breakfast.|てから contradicts 時間がなくて; ないで says how you left.
n4_naide_kudasai|〜ないでください|ないでくださいませんか|N4|request-permission|negative-request|please don't|V-nai|で|3|N|-|any|diff|Polite prohibition|n5_te_kudasai,n4_nasai,n5_tai|Polite negative request, softer than てはいけない: ここで写真を撮らないでください.|美術館の中では、写真を撮ら＿＿＿。|ないでください|Please don't take photos inside the museum.|てください needs the te-form (撮って); fails after 撮ら.
n4_te_wa_ikenai|〜てはいけない|ちゃだめ,てはならない|N4|request-permission|prohibition|must not|V-te|は|2|N|-|any|any|Rules|n5_te_mo_ii,n4_nakute_mo_ii,n5_te_kudasai|Prohibition by rule: 試験中に話してはいけません.|試験中は、隣の人と話して＿＿＿。|はいけません|During the exam, you must not talk to the person next to you.|てもいい gives permission; fails because exams forbid talking.
n4_you_vol|〜(よ)う（意志）|ようと思う,ようか|N4|intention-will|volitional|let's; I'll (plain volitional)|V-vol|なし|1|N|0|will_ok|same|Plain version of ましょう|n5_mashou,n4_tsumori,n4_hazu|Casual "let's", or your own decision with と思う: 一緒に帰ろう／来年留学しようと思う.|来年、日本へ留学し＿＿＿と思っています。|よう|I'm thinking of studying in Japan next year.|ましょう is polite speech to others; fails before と思う.
n4_sou_na|〜なさそう|なさそうだ,よさそう|N4|appearance|negative-look|doesn't look (like); seems not|i-adj-stem,na-adj|なし|2|N|-|any|any|ない → なさそう; いい → よさそう|n4_souda_1,n4_you_da,n4_souda_2|Negative appearance: このケーキはあまり甘くなさそうだ.|この映画は、あまり面白く＿＿＿ですね。|なさそう|This movie doesn't look very interesting.|そう alone can't follow 面白く; the negative needs なさそう.
n4_rashii|〜らしい（推量）|らしい|N4|conjecture-hearsay|apparently|apparently; I hear (indirect evidence)|plain-form,N|なし|2|N|0|any|any|Not for your own direct experience|n5_tai,n4_nasai,n4_tagaru|Inference from rumor or indirect evidence: 田中さんは会社を辞めるらしい.|うわさによると、田中さんは来月会社を辞める＿＿＿。|らしい|Rumor has it Mr. Tanaka is quitting next month.|たい is the speaker's own wish; fails because this reports a rumor about Tanaka.
```

### S2 CONFUSABLE_GROUPS
```
group_id|pattern_ids|dimension_that_differs|rule|test_sentence_jp|answer_id|why_others_fail
gs15|n4_tara_1,n4_to,n4_ba|main_clause|と can't take a request or volition in the main clause; たら can. ば with action verbs also avoids requests.|家に着い＿＿＿、メールしてください。|n4_tara_1|n4_to:needs V-dict and can't take a request; n4_ba:needs the ば-form (着けば)
gs16|n4_node,n4_noni,n5_ga_but|meaning|ので gives a reason; のに and が show contrast.|雨が降っている＿＿＿、今日は家にいます。|n4_node|n4_noni:shows an unexpected result, but staying home is expected; n5_ga_but:shows contrast, but staying home follows from the rain
gs17|n4_te_aru,n5_te_iru,n4_te_oku|connection|が + transitive te-form + ある = a prepared state; ている and ておく need を with a transitive verb.|テーブルの上に、お皿が並べて＿＿＿。|n4_te_aru|n5_te_iru:a transitive verb with が can't take ている; n4_te_oku:needs を and describes doing, not a state
gs18|n4_souda_1,n4_souda_2,n4_rashii|connection|"Looks like" そうだ takes the masu-stem; hearsay そうだ and らしい take the plain form.|空が暗いですね。雨が降り＿＿＿です。|n4_souda_1|n4_souda_2:needs the plain form (降るそうだ); n4_rashii:needs the plain form (降るらしい)
```


### S13 HOW_TO_TELL_APART
```
a|b|tell
n2_nomi|n5_dake|Both mean "only". のみ is stiff written language (notices, rules, 〜のみならず); だけ is the everyday word you say aloud and can combine as できるだけ・好きなだけ.
n2_douyara|n2_sekkaku|どうやら is a guess from evidence (どうやら雨らしい); せっかく is about an effort or rare chance that shouldn't be wasted.
n2_douyara|n3_masaka|どうやら leans toward "it seems so" (ends in ようだ・らしい); まさか rejects the idea (ends in ないだろう・とは).
n2_gatai|n2_you_ga_nai|がたい: you can't bring yourself to accept or believe it (信じがたい). ようがない: there is no method or means at all (連絡しようがない).
n2_hoka_nai|n3_shika_nai|Same meaning "no choice but". ほかない is the more formal, written form; しかない is conversational.
n2_kara_iu_to|n3_nitotte|から言うと names the criterion you judge by (味から言うと); にとって names for whom something has value (私にとって).
n2_kara_iu_to|n3_nitsuite|から言うと is "judging from this angle" and leads to a verdict; について is just the topic being discussed.
n2_kara_koso|n4_kara|からこそ stresses that exactly this is the reason, often against expectation (厳しいからこそ); plain から only states a reason.
n2_kara_suru_to|n2_kara_miru_to|からすると infers from a clue or stands in someone's position; から見ると is how it looks when viewed from that side.
n2_kko_nai|n3_zurai|っこない = "no way it can happen" (わかりっこない); づらい／にくい = possible but awkward or hard to do.
n2_mottomo|n2_tadashi|もっとも adds a softer afterthought that partly takes back what was said (もっとも、例外もある); ただし sets a formal condition or exception, as in rules.
n2_nao|n2_shikamo|なお adds a separate supplementary notice (なお、詳細は…); しかも piles a stronger point of the same direction onto the first (安い、しかもうまい).
n2_ni_itaru_made|n3_ni_kakete|に至るまで stresses the range reaches even surprising details (服装に至るまで); から〜にかけて is a rough span of time or place.
n2_ni_kagirazu|n2_wa_mochiron|に限らず = "not limited to X, others too"; はもちろん = "X goes without saying, and even Y".
n2_ni_mo_mashite|n3_hodo_nai|にもまして = even more than X; ほど〜ない = not as much as X. They point in opposite directions.
n2_ni_mo_mashite|n3_toshite|にもまして compares ("more than before"); として gives a role or capacity.
n2_ni_motozuite|n2_ni_sotte|に基づいて: built on a basis such as data or law. に沿って: carried out following a line, plan or wishes.
n2_ni_motozuite|n2_wo_moto_ni|に基づいて is strict conformity to rules or facts; をもとに is using something as raw material to create something new (実話をもとにした映画).
n2_ni_oite|n3_nikanshite|において gives the place, time or field where something happens; に関して gives the subject it is about.
n2_ni_oite|n5_de|において is the formal written version of place で; で is everyday speech and also marks means.
n2_ni_sakidatte|n2_ni_saishite|に先立って is strictly BEFORE the event (preparation); に際して is AT the occasion of it.
n2_ni_soui_nai|n3_ni_chigai_nai|Same "must be". に相違ない is very stiff and written; に違いない is normal.
n2_ni_tomonatte|n3_totomoni|に伴って: one change brings another along (cause side first). とともに: two things happen together, and also "together with someone".
n2_ni_tsuki_2|n3_goto_ni|につき is "per unit" for prices and rules (一人につき千円); ごとに is "every time / every interval" (三時間ごとに).
n2_ni_wataru|n2_ni_oite|にわたって stresses a wide extent (三日にわたって); において just locates the event.
n2_ni_wataru|n2_o_tooshite|にわたって covers a whole wide range; を通じて／を通して is "throughout continuously" or "through a go-between".
n2_nite|n2_ni_oite|にて is a short notice-style で (place, means: 郵送にて); において adds the field or context sense and takes における before nouns.
n2_nite|n3_nitotte|にて = at / by; にとって = from someone's viewpoint.
n2_nite|n3_nitsuite|にて = at / by; について = about.
n2_no_dewa_nai_darou_ka|n2_to_kangaerareru|のではないだろうか is the writer softly proposing their own view as a question; と考えられる states it as an objective judgment.
n2_no_moto_de|n2_ni_oite|のもとで means under someone's guidance or a condition (先生のもとで); において is only the setting.
n2_no_moto_de|n2_wo_moto_ni|のもとで = UNDER (supervision, conditions); をもとに = USING as source material.
n2_no_ue_dewa|n2_ue_jou|の上では = on paper / in the figures (often differs from reality: 暦の上では春); 上 = from that standpoint (健康上、安全上).
n2_no_ue_dewa|n3_ni_yoru_to|の上では = as far as the record or form shows; によると names a source of hearsay and ends in そうだ・らしい.
n2_nuki_de|n2_wo_nozoite|抜きで = doing without something normally included (朝食抜き); を除いて = excluding an exception from a set (一人を除いて全員).
n2_o_tooshite|n3_toshite|を通して = through a channel or period; として = in the role of. Look for を versus と.
n2_roku_ni|n3_kesshite|ろくに〜ない = not done properly or enough; 決して〜ない = absolutely never.
n2_sekkaku|n2_kaette|せっかく = effort or chance that deserves not to be wasted; かえって = the result is the opposite of what was intended.
n2_shidai_2|n2_ni_oujite|次第で = the outcome depends entirely on it; に応じて = adjusted to match it (収入に応じて).
n2_shikamo|n2_sonoue|Both "moreover". しかも can sharpen the same item (安くてしかも新品); その上 stacks a further event or fact on top.
n2_shitagatte|n2_sonoue|したがって draws a logical conclusion; その上 only adds another point.
n2_tadashi|n2_nao|ただし limits what was just said (a condition or exception); なお adds extra information without limiting it.
n2_te_naranai|n3_te_shikata_ga_nai|てならない is literary and for feelings that well up on their own (思えてならない); てしかたがない is the spoken version.
n2_te_naranai|n3_te_tamaranai|てならない suits spontaneous feelings and thoughts; てたまらない suits unbearable bodily or emotional urges (暑くてたまらない).
n2_to_itta|n2_wo_hajime|といった lists several examples before a noun (寿司や天ぷらといった料理); をはじめ names ONE chief representative and then the rest.
n2_to_itta|n4_nado|といった links the examples to a following noun and is written; など can end the list on its own and is general.
n2_to_itte_mo|n2_to_wa_ie|といっても corrects an inflated impression ("I say X, but only slightly"); とはいえ formally concedes a fact and then objects.
n2_to_iu_koto_wa|n3_toiu_koto_da|ということは starts an inference ("so that means…"); ということだ at the end reports hearsay or concludes.
n2_tokoro_ta|n2_totan|たところ = did something and then found a result (neutral, formal); たとたん = something sudden happened the very instant.
n2_ue_jou|n3_nitsuite|上 = from the standpoint of (教育上よくない); について = about a topic.
n2_ue_ni|n2_bakari_ka|上に adds a second point of the same direction after a full description (狭い上に暗い); ばかりか says "not only X, even the more surprising Y" with も・まで.
n2_ue_ni|n3_dake_dewa_naku|上に keeps the same good or bad direction and stresses piling up; だけでなく is a neutral "not only… but also".
n2_wa_sate_oki|n2_wa_tomokaku|はさておき postpones a topic to deal with something else first; はともかく says X may be doubtful, but at least Y.
n2_wo_chuushin_ni|n2_wo_moto_ni|を中心に = with X at the center of activity; をもとに = with X as the source material.
n2_wo_hajime|n2_wa_mochiron|をはじめ introduces the leading example of a group; はもちろん says X is obvious and adds a less obvious item with も.
n2_wo_hajime|n2_wo_chuushin_ni|をはじめ = starting the list with X; を中心に = X is the core around which things happen.
n2_wo_megutte|n3_nikanshite|をめぐって needs dispute or debate among several parties; に関して is neutral "regarding".
n2_wo_megutte|n3_nitaishite|をめぐって = conflict surrounding an issue; に対して = action aimed at a target, or contrast.
n2_wo_moto_ni|n2_ni_sotte|をもとに = made from source material; に沿って = following along a guideline.
n2_wo_nozoite|n2_wo_hajime|を除いて takes X OUT of the group; をはじめ puts X first IN the group.
n2_wo_nozoite|n2_wo_towazu|を除いて excludes something; を問わず says it doesn't matter which (年齢を問わず).
n2_wo_to_shite|n2_ni_motozuite|AをBとして treats A as B (彼を会長として); に基づいて takes something as the factual basis.
n2_wo_to_shite|n2_wo_chuushin_ni|AをBとして assigns A the role B; を中心に makes it the center.
n2_wo_to_shite|n2_wo_moto_ni|AをBとして needs a second noun for the role; Aをもとに goes straight on to what is created from A.
n2_yohodo|n2_kaette|よほど guesses a high degree (よほど疲れたのだろう); かえって reports a reverse effect.
n2_yohodo|n3_masaka|よほど = "it must be really…"; まさか = "surely not".
n2_yori_formal|n2_ni_oite|より is formal "from" (a starting point: 三時より); において is "at / in".
n2_yori_formal|n2_nite|より = from; にて = at / by.
n3_ageru|n3_au|上げる = complete with effort (書き上げる); 合う = do to each other (話し合う).
n3_ageru|n3_kake|上げる = finished completely; かける = stopped partway or about to.
n3_au|n3_kiru|合う = mutually; 切る = to the very end.
n3_dake_dewa_naku|n2_bakari_ka|だけでなく is a neutral "not only"; ばかりか is stronger and written, and the second item is more surprising.
n3_de_yuumei|n3_nikanshite|で有名 gives the reason for fame; に関して gives a subject matter.
n3_de_yuumei|n3_niyotte|で有名 is "famous for"; によって marks agent, means or variation.
n3_de_yuumei|n3_toshite|XはYで有名 = famous because of Y; Yとして有名 would mean famous in the capacity of Y.
n3_gimi|n3_gachi|気味 = a slight sign right now (風邪気味); がち = happens often, a tendency (休みがち).
n3_hodo|n3_kurai|ほど suits high degree and written style; くらい is casual and can belittle ("at least that much").
n3_ja_nai|n4_darou|じゃない pushes or rebukes ("isn't it!"); だろう is a guess, or with rising tone a check.
n3_ka_nanika|n5_ya|か何か = "X or something like it" (one vague choice); や lists two or more nouns.
n3_kake|n3_kiru|かける = halfway; 切る = completely finished.
n3_kesshite|n3_totemo_nai|決して〜ない is a firm denial or resolve; とても〜ない is "can't possibly" and needs a potential negative.
n3_komu|n3_au|込む = into, or thoroughly (考え込む); 合う = each other.
n3_komu|n3_kiru|込む = go deep into a state; 切る = reach the end or limit.
n3_masaka|n4_kamoshirenai|まさか is strong disbelief before the clause; かもしれない is a neutral possibility at the end.
n3_mettani|n3_betsu_ni|めったに〜ない is about frequency (rarely); 別に〜ない is about degree or importance (not particularly).
n3_mon|n3_shi|もん is a childish excuse closing the sentence; し lists reasons, implying there are others.
n3_muki_muke|n3_nitotte|向き／向け = suited or designed for a group of users; にとって = how something feels from a viewpoint, followed by a judgment.
n3_muki_muke|n3_toshite|向け = aimed at; として = serving as.
n3_naosu|n3_au|直す = redo to improve; 合う = mutually.
n3_naosu|n3_kiru|直す = do again; 切る = do to the end.
n3_ni_kakete|n2_ni_wataru|から〜にかけて has two rough end points; にわたって takes one amount or area and stresses how wide it is.
n3_ni_kimatte_iru|n3_ni_chigai_nai|に決まっている is blunt spoken certainty ("obviously"); に違いない is a reasoned strong inference.
n3_ni_yoru_to|n3_nitotte|によると = according to a source; にとって = for someone.
n3_ni_yoru_to|n3_niyotte|によると introduces hearsay (ends そうだ・らしい); によって marks cause, means, agent or "depending on".
n3_nikanshite|n3_nitaishite|に関して = about; に対して = toward a target, or in contrast.
n3_nikawatte|n3_nikurabete|に代わって = replacing; に比べて = comparing.
n3_nikurabete|n2_ni_hanshite|に比べて compares degrees; に反して says the result goes against an expectation.
n3_nikurabete|n3_nitaishite|に比べて measures one against another (more / less); に対して sets two facts side by side as opposites, or names a target.
n3_nishitagatte|n2_ni_tomonatte|にしたがって: B changes step by step following A, or "obey". に伴って: B accompanies a larger change, formal.
n3_nishitagatte|n3_totomoni|にしたがって is gradual proportion or obeying; とともに is simultaneous or together with.
n3_nitaishite|n2_ni_hanshite|に対して = toward / whereas; に反して = against expectations or rules.
n3_nitsuite|n2_wo_megutte|について = simply about; をめぐって = a controversy around it.
n3_nitsuite|n3_nikanshite|Same topic meaning; に関して is more formal and broader.
n3_nitsuite|n3_nitaishite|について = about X; に対して = directed at X (an answer or attitude toward).
n3_nitsurete|n2_ni_tomonatte|につれて needs gradual change on both sides; に伴って also works for a one-time event.
n3_nitsurete|n3_nishitagatte|につれて is natural proportional change only; にしたがって can also mean following instructions.
n3_niyotte|n2_ni_oujite|によって = differs depending on; に応じて = deliberately adjusted to suit.
n3_niyotte|n2_shidai_2|によって = varies with; 次第 = the result is decided by it.
n3_shi|n4_kara|し hints at further reasons ("and besides"); から gives the reason.
n3_te_tamaranai|n3_te_shikata_ga_nai|Close synonyms: たまらない stresses "unbearable"; しかたがない stresses "can't help it" and also fits mild nagging feelings.
n3_to_ieba|n3_nitsuite|といえば picks up a word just mentioned and jumps to an association; について sets a topic to discuss.
n3_toiu_koto_da|n4_souda_2|ということだ passes on a message more formally and can follow orders or volitional forms; そうだ is plain hearsay after plain form.
n3_toka|n3_toiu_koto_da|とか is vague, half-remembered hearsay; ということだ reports it definitely.
n3_toosu|n3_ageru|通す = persist from start to end; 上げる = finish producing something.
n3_toosu|n3_kiru|通す = keep at it all the way through (a stance or duration); 切る = use up or finish completely.
n3_toshite|n3_nikawatte|として = in this role; に代わって = in place of someone else.
n3_toshite|n3_nitotte|として = acting as (a role); にとって = from the viewpoint of, followed by a judgment such as 大切だ.
n3_totomoni|n3_nitsurete|とともに can be simple togetherness; につれて requires gradual change.
n3_towa_kagiranai|n2_to_iu_mono_dewa_nai|とは限らない = there can be exceptions; というものではない = rejects the idea that this condition is enough or right.
n3_wa_betsu_to_shite|n2_wo_nozoite|は別として sets a matter aside from the discussion; を除いて removes members from a set.
n3_wa_betsu_to_shite|n3_nitotte|は別として = apart from; にとって = for.
n3_wa_betsu_to_shite|n3_toshite|は別として = setting aside; として = as a role.
n3_wake_ga_nai|n3_wake_dewa_nai|わけがない = impossible; わけではない = "it's not that…", only partial denial.
n3_zutsu|n3_okini|ずつ = an equal amount each (一つずつ); おきに = at intervals, skipping (一日おきに = every other day).
n4_bakari|n5_koto_ga_aru|たばかり = just now; たことがある = at least once in your life.
n4_deshouka|n4_ka_dou_ka|でしょうか ends a polite question; かどうか sits inside a sentence as "whether".
n4_deshouka|n5_ne_yo|でしょうか asks politely; ね／よ confirm or inform.
n4_koto_ni_suru|n4_tsumori|ことにする is the act of deciding; つもり is an intention you already hold.
n4_nado|n5_to|など implies there are other items; と is the complete list.
n4_nado|n5_ya|や joins nouns in an open list; など follows the last noun to mean "and so on".
n4_nakute_mo_ii|n4_nakereba_naranai|なくてもいい = not necessary; なければならない = necessary.
n4_te_iku|n4_te_aru|ていく／てくる show change moving in time or space; てある is a state someone left on purpose.
n4_te_iru|n4_te_aru|ている (progressive) is someone doing it now, with を; てある is the finished result of someone's preparation, often with が.
n4_te_kureru|n4_te_hoshii|てくれる = someone does it for me; てほしい = I want them to.
n4_te_miru|n4_te_aru|てみる = try and see; てある = already done and left that way.
n4_you_ni_suru|n4_tsumori|ようにする = make a habit or effort; つもり = plan.
n5_de|n5_e|で = where an action happens or by what means; へ = direction of movement.
n5_de|n5_wo|で = place of action or means; を = the object, or the space passed through.
n5_e|n5_to|へ = toward a place; と = with someone, or "and".
n5_e|n5_wo|へ = destination direction; を = object or route through.
n5_ga_but|n5_kara_reason|が／けど = contrast (but); から = reason (so).
n5_ga_subj|n5_de|が marks who or what does it; で marks where or with what.
n5_ga_subj|n5_wa|が brings new information or answers "who?"; は sets a known topic and often contrasts.
n5_ichiban|n5_yori|で一番 = the top within a group; より = compared with one other thing.
n5_kara|n5_de|から = starting point; で = place of action or means.
n5_mo|n5_de|も = also; で = at / by.
n5_mo|n5_wo|も = also (replaces を); を just marks the object.
n5_ne_yo|n5_ka|ね／よ confirm or tell; か asks.
n5_no|n5_ga_subj|の links two nouns; が marks the subject of a predicate.
n5_no|n5_to|の = possession or description; と = "and".
n5_te_iru|n4_te_aru|ている = ongoing action or natural resulting state; てある = state deliberately prepared by someone.
n5_te_iru|n4_te_miru|ている = is doing; てみる = try doing.
n5_to|n5_de|と = together with; で = by means of.
n5_to|n5_wo|と = with / and; を = object.
n5_to|n5_ya|と gives the complete list; や gives only examples.
n5_wa|n5_de|は = topic; で = place or means.
n5_wa|n5_wo|は = topic (may contrast); を = direct object.
n5_wo|n5_ga_subj|を = what the action is done to; が = who or what does it or exists.
n5_ya|n5_de|や = "and (among others)"; で = at / by.
n5_ya|n5_wo|や joins nouns; を marks the object.
n5_yasui|n5_masu|やすい／にくい describe ease or difficulty; ます only makes the verb polite.
n5_yori|n5_kara|より = "than" in comparisons; から = "from".
```


### S14 EQUIVALENT_SETS
```
meaning|ids
because|n3_mon,n4_kara,n3_tame_cause,n2_ni_tsuki_1
only|n5_dake,n2_nomi
must, have to|n3_nai_to,n4_nakereba_naranai,n2_neba_naranai
must not|n5_te_wa_ikenai,n2_te_wa_naranai
no choice but to|n3_shika_nai,n2_hoka_nai,n2_zaru_wo_enai
at, in (place or setting)|n5_de,n2_ni_oite,n2_nite
from (starting point)|n5_kara,n2_yori_formal
about, regarding|n3_nitsuite,n3_nikanshite
I hear that|n3_toka,n4_souda_2,n3_toiu_koto_da
probably|n4_darou,n5_deshou
it must be|n3_ni_kimatte_iru,n3_ni_chigai_nai,n2_ni_soui_nai
no way it can be|n2_kko_nai,n3_wake_ga_nai
seems like|n3_mitai,n4_you_da,n3_to_mieru
even if|n3_tatte,n4_temo,n3_toshite_mo,n2_ni_shiro
even though, although|n3_kuse_ni,n4_noni,n2_nagara_mo,n2_ni_mo_kakawarazu
as soon as|n2_totan,n2_shidai_1,n2_yaina_ya
when, on the occasion of|n5_toki,n2_sai_ni,n2_ni_saishite
before|n5_mae_ni,n2_ni_sakidatte
since (doing)|n4_te_kara,n2_te_irai
without doing|n4_naide,n3_zu_ni,n2_koto_naku
moreover, on top of that|n2_omakeni,n2_sonoue,n2_ni_kuwaete
instead of|n3_kawari_ni,n3_nikawatte
let's, shall we|n4_you_vol,n5_mashou,n2_you_dewa_nai_ka
please do|n4_nasai,n5_te_kudasai,n2_o_negau
not (negative verb)|n5_nai,n2_nu
whether or not|n4_ka_dou_ka,n2_ka_ina_ka
can, be able to|n4_potential,n4_koto_ga_dekiru,n2_uru
no need to|n4_nakute_mo_ii,n3_koto_wa_nai
such as|n4_nado,n2_to_itta
merely, nothing more than|n2_ni_suginai,n2_de_shika_nai
setting X aside|n2_wa_tomokaku,n2_wa_sate_oki
as X changes, Y changes|n3_nishitagatte,n2_ni_tomonatte
to the extent that|n3_kurai,n3_hodo
extremely, can't help feeling|n3_te_shikata_ga_nai,n2_te_naranai
in order to|n4_tame_ni,n3_ni_wa_purpose
```

### S15 GRAMMAR_N1
Generated for this app on 2026-12-11 and reviewed by a second reader on 2026-12-11 (milestone M7). Same columns as S1.
```
id|pattern|variants|level|cluster|subcluster|meaning_en|connection|particles_in_pattern|formality|spoken_only|polarity|main_clause|subject|tense_note|contrast_ids|nuance|example_jp|answer|example_en|trap
n1_ga_hayai_ka|〜が早いか|が早いか|N1|time|immediate-sequence|no sooner than; the instant|V-dict,V-ta|が,か|4|N|0|fact_past,surprise|any|Main clause is a past fact|n2_totan,n2_yaina_ya,n1_nari|The second action follows the first almost at once; written, slightly literary. Not for requests or plans.|ベルが鳴る＿＿＿、生徒たちは教室を飛び出した。|が早いか|The instant the bell rang, the pupils rushed out of the classroom.|とたん needs the ta form; が早いか takes the dictionary form freely and cannot end in a request.
n1_nari|〜なり|なり|N1|time|immediate-sequence|as soon as; right after|V-dict|なし|4|N|0|fact_past,third_person_only|same|Main clause is past; same subject in both clauses|n1_ga_hayai_ka,n2_yaina_ya,n2_totan|Someone does an unexpected second thing right after the first; describes another person, not the speaker.|彼は家に帰る＿＿＿、自分の部屋に閉じこもった。|なり|As soon as he got home, he shut himself in his room.|Not used about oneself or for future plans; then use とすぐに.
n1_sobakara|〜そばから|そばから|N1|time|repeated-undoing|no sooner than (it is undone again)|V-dict,V-ta|から|3|N|-|neg_result|any|Habitual repetition|n1_ga_hayai_ka,n2_totan,n3_tabi_ni|Each time X is done it is undone at once; repeated and usually frustrating.|年のせいか、覚えた＿＿＿忘れてしまう。|そばから|Maybe it's my age, but I forget things as soon as I learn them.|A one-off event takes とたん; そばから implies it keeps happening.
n1_wo_kagiri_ni|〜を限りに|を限りとして|N1|time|end-point|as of (and no longer after)|N|を,に|4|N|0|will_ok|any|Noun is a time: 今日, 今回|n1_wo_motte,n2_kagiri,n2_wo_keiki_ni|Marks the last occasion; something that continued stops after this point.|今日＿＿＿、たばこをやめることにした。|を限りに|As of today, I've decided to quit smoking.|をきっかけに starts something; を限りに ends it.
n1_wo_motte|〜をもって|をもちまして|N1|time|end-point-means|as of; by means of|N|を|5|N|0|any|any|Formal notices and speeches|n1_wo_kagiri_ni,n3_niyotte,n2_o_tooshite|Official: the time something ends or begins, or the means by which something is done.|本日＿＿＿受付を終了いたします。|をもって|Registration closes as of today.|In speech to customers the humble form をもちまして is more common.
n1_ni_sakigakete|〜に先駆けて|に先駆け|N1|time|ahead-of|ahead of; before (others)|N|に,て|4|N|0|any|any|Being first among comparable things|n2_ni_sakidatte,n1_wo_kawakiri_ni|Doing something earlier than others and leading them; a new product or system.|全国＿＿＿、この町で新しいごみの制度が始まった。|に先駆けて|Ahead of the rest of the country, this town started a new rubbish system.|に先立って is preparation before an event; に先駆けて is being first.
n1_wo_kawakiri_ni|〜を皮切りに|を皮切りとして|N1|time|starting-point|starting with|N|を,に|4|N|0|any|any|Followed by a series of similar events|n2_wo_hajime,n2_wo_keiki_ni,n1_ni_sakigakete|The first of a series that then spreads or continues.|東京公演＿＿＿、全国ツアーが始まる。|を皮切りに|Starting with the Tokyo show, the national tour begins.|をはじめ lists a representative example; を皮切りに is the first of a sequence in time.
n1_ni_itatte|〜に至って(は)|に至っても,に至り|N1|time|only-when|only when it came to; at the point of|V-dict,N|に,て|4|N|-|any|any|Usually with ようやく or やっと|n2_ni_itaru_made,n3_te_hajimete|An extreme stage is reached before anything changes; ては also picks out an extreme example.|事故が起きる＿＿＿、ようやく市は対策を始めた。|に至って|Only when an accident happened did the city finally act.|て初めて is neutral; に至って stresses that it took an extreme situation.
n1_toatte|〜とあって|とあっては|N1|cause|special-circumstance|because (it is such a special case)|plain-form,N|と,て|4|N|0|any|any|Main clause is an observed fact|n2_dake_atte,n3_okagede,n1_tomo_naruto|Explains a natural result from a special situation; written, often news style.|連休＿＿＿、観光地はどこも人でいっぱいだ。|とあって|With it being a long weekend, every tourist spot is packed.|The main clause is not the speaker's will or request.
n1_tomo_naruto|〜ともなると／〜ともなれば|ともなれば|N1|standpoint-evaluation|higher-stage|once it becomes; when it comes to|N,V-dict|と,も|3|N|0|any|any|Generalises about a higher level|n1_toatte,n2_ue_wa|At a higher position or stage, something naturally follows.|社長＿＿＿、休みの日でも仕事の電話がかかってくる。|ともなると|Once you're the company president, work calls come even on days off.|とあって is a cause for one case; ともなると states what is normal at that level.
n1_de_are|〜であれ／〜であろうと|であろうと,であっても|N1|concession|whatever-case|whether it is; even if it is|N|で,あれ|4|N|0|any|any|Applies the rule to any case|n2_ni_shiro,n3_tatoe_temo,n1_you_ga|Whatever the noun is, the main statement holds.|たとえ子ども＿＿＿、ルールは守らなければならない。|であれ|Even if you're a child, you have to follow the rules.|Takes a noun; a verb uses ようが or ても.
n1_you_ga|〜(よ)うが／〜(よ)うと|ようと,うが|N1|concession|no-matter|no matter (what/how)|V-vol,i-adj|が,と|3|N|0|will_ok,any|any|Volitional form, not past|n1_de_are,n3_tatoe_temo,n1_you_ga_mai_ga|Strong: whatever happens, the main statement does not change.|人に何と言われ＿＿＿、自分の道を進むつもりだ。|ようが|Whatever people say to me, I intend to go my own way.|ても is neutral; ようが sounds defiant.
n1_you_ga_mai_ga|〜(よ)うが〜まいが|ようと〜まいと|N1|concession|whether-or-not|whether or not|V-vol|が,まい|4|N|0|any|any|Same verb twice, volitional then まい|n2_you_ka_mai_ka,n1_you_ga,n2_ni_kakawarazu|Doing it or not doing it makes no difference to the main clause.|雨が降ろうが降る＿＿＿、試合は行われる。|まいが|Rain or no rain, the match will go ahead.|うか〜まいか is deciding; うが〜まいが is "it doesn't matter".
n1_nagara_ni|〜ながらに(して)|ながらの,ながらにして|N1|appearance|unchanged-state|while still; as it was since|N,V-masu-stem|ながら,に|4|N|0|any|any|Fixed words: 涙, 生まれ, 昔, 居|n2_nagara_mo,n5_nagara,n2_mama_ni|A state that has stayed the same; mostly set phrases like 生まれながらに, 涙ながらに.|彼女は涙＿＿＿事故の様子を語った。|ながらに|In tears, she described the accident.|Not ordinary "while doing"; that is ながら with any verb.
n1_te_yamanai|〜てやまない|てやみません|N1|emotion|lasting-wish|never stop (hoping, wishing)|V-te|て|5|N|0|speaker_only|same|Verbs of wishing: 願う, 祈る, 期待する|n2_te_naranai,n2_zu_ni_wa_irarenai|A deep feeling held continuously; speeches and letters.|卒業生の皆さんの活躍を願って＿＿＿。|やまない|I never cease to hope that our graduates will do well.|Not for actions; only feelings like 願う or 愛する.
n1_wo_kinjienai|〜を禁じ得ない|を禁じえない|N1|emotion|cannot-suppress|cannot help (feeling)|N|を|5|N|0|speaker_only|same|Emotion nouns: 怒り, 涙, 同情|n2_zu_ni_wa_irarenai,n2_te_naranai,n1_te_yamanai|A feeling rises that one cannot hold back; very formal.|被害者の話を聞いて、怒り＿＿＿。|を禁じ得ない|Hearing the victims' account, I cannot help feeling anger.|ずにはいられない follows a verb; を禁じ得ない follows an emotion noun.
n1_kiwamarinai|〜極まりない／〜極まる|極まる|N1|extent-limit|extreme-negative|extremely (usually bad)|na-adj|なし|4|N|-|emotion_eval|any|Mostly negative na-adjectives|n1_no_kiwami,n1_no_itari,n1_to_ittara_nai|Criticism at the highest degree: 失礼極まりない, 危険極まりない.|彼の態度は失礼＿＿＿。|極まりない|His attitude is extremely rude.|Follows a na-adjective directly, not a noun with の.
n1_no_itari|〜の至り|至りです|N1|extent-limit|utmost-honour|the height of (honour, joy)|N|の|5|N|+|speaker_only|same|Fixed: 光栄, 感激, 若気|n1_no_kiwami,n1_kiwamarinai|Formal thanks or humility; also 若気の至り for youthful folly.|このような賞をいただき、光栄＿＿＿です。|の至り|It is the greatest honour to receive such an award.|極まりない is criticism; の至り is gratitude.
n1_no_kiwami|〜の極み|極みだ|N1|extent-limit|peak|the height of; the ultimate|N|の|4|N|0|emotion_eval|any|Nouns: ぜいたく, 疲労, 無責任|n1_no_itari,n1_kiwamarinai|The very top of a feeling or state, good or bad.|一流のシェフの料理を毎日食べるとは、ぜいたく＿＿＿だ。|の極み|Eating food by a top chef every day is the height of luxury.|の至り is mostly for thanks; の極み is any extreme.
n1_to_ittara_nai|〜といったらない|といったらありはしない,ったらない|N1|extent-limit|indescribable|indescribably; so (much) that words fail|N,i-adj|と,いったら|2|N|0|emotion_eval|any|Feeling noun or i-adj|n1_kiwamarinai,n2_te_naranai,n1_no_kiwami|So strong it can't be put into words; spoken ったらない is casual.|富士山の頂上から見る朝日の美しさ＿＿＿。|といったらない|The beauty of the sunrise from the top of Fuji is beyond words.|Not a negation: といったらない means "extremely".
n1_made_da|〜までだ／〜までのことだ|までのことだ|N1|intention-will|last-resort|will simply (do); that is all|V-dict,V-ta|まで|3|N|0|will_ok|same|Dictionary form: resolve; ta form: "I only did"|n2_hoka_nai,n2_made_mo_nai,n2_zaru_wo_enai|If nothing else works, just do this; with ta, "I only did X, nothing more".|バスがないなら、歩いて帰る＿＿＿。|までだ|If there's no bus, I'll simply walk home.|までもない means "no need to"; までだ means "just do it".
n1_ni_wa_ataranai|〜には当たらない|に当たらない|N1|standpoint-evaluation|no-need|no need to; not worth|V-dict,N|に,は|4|N|-|any|any|Verbs of reaction: 驚く, 非難する|n2_made_mo_nai,n3_koto_wa_nai|The reaction is not called for: 驚くには当たらない.|あれだけ練習したのだから、彼が勝ったのも驚く＿＿＿。|には当たらない|After all that practice, his win is nothing to be surprised at.|ことはない gives advice; には当たらない judges a reaction.
n1_ni_taenai|〜に堪えない|にたえない|N1|emotion|cannot-bear|cannot bear to; deeply (feel)|V-dict,N|に|4|N|-|emotion_eval|any|With 見る, 聞く: unbearable. With 感謝, 喜び: deeply|n1_ni_taeru,n2_te_naranai|With 見る or 聞く: too bad to watch or hear. With 感謝 or 喜び: feel deeply.|この番組は内容がひどくて、見る＿＿＿。|に堪えない|This programme is so bad it's unbearable to watch.|に堪える means "worth"; に堪えない is its negative with a different sense.
n1_ni_taeru|〜に堪える|にたえる|N1|standpoint-evaluation|worth|worth (doing); can stand up to|V-dict,N|に|4|N|+|any|any|Nouns: 鑑賞, 批判, 使用|n2_ni_ataisuru,n1_ni_taenai,n1_ni_tariru|Good enough to bear an action: 鑑賞に堪える.|子ども向けの映画だが、大人の鑑賞＿＿＿作品だ。|に堪える|It's a children's film, but one that stands up to adult viewing.|に値する is "deserves"; に堪える is "is good enough to withstand".
n1_ni_tariru|〜に足る|に足りる|N1|standpoint-evaluation|sufficient|worthy of; enough to|V-dict,N|に|4|N|+|any|any|Often 信頼する, 満足する, 取るに足らない|n2_ni_ataisuru,n1_ni_taeru|Has enough value for the action; 取るに足らない means trivial.|彼は信頼する＿＿＿人物だ。|に足る|He is a person worthy of trust.|Negative set phrase 取るに足らない means "not worth bothering about".
n1_bekarazu|〜べからず|べからざる|N1|obligation|prohibition-sign|must not (on signs)|V-dict|べから|5|N|-|any|any|する becomes するべからず or すべからず|n3_beki,n2_te_wa_naranai,n1_bekumo_nai|Old-style written ban on notices and in sayings.|芝生に入る＿＿＿。|べからず|Keep off the grass.|べからざる is the form before a noun: 欠くべからざる.
n1_beku|〜べく|べく,すべく|N1|purpose|written-purpose|in order to|V-dict|べく|4|N|0|will_ok|same|する becomes するべく or すべく|n4_tame_ni,n4_you_ni_purpose,n1_bekumo_nai|Written purpose clause; the main clause is the subject's deliberate action.|留学する＿＿＿、毎日アルバイトをしてお金をためている。|べく|I work part-time every day to save up to study abroad.|Not for wishes outside one's control; use ように.
n1_bekumo_nai|〜べくもない|べくもなく|N1|possibility-judgment|impossible|there is no way (to)|V-dict|べく,も|4|N|-|any|any|Often 知る, 望む, 比べる|n2_you_ga_nai,n2_kko_nai,n2_uru|Impossible from the start: 知るべくもない, 比ぶべくもない.|素人の私が、プロに勝つ＿＿＿。|べくもない|There's no way an amateur like me could beat a pro.|べく alone is purpose; べくもない is impossibility.
n1_dani|〜だに|だにしない|N1|emphasis|even-imagine|even (to think of)|V-dict,N|なし|5|N|0|emotion_eval|any|With 想像する, 考える, 聞く; also 夢にだに|n1_sura,n3_sae|Even imagining it is enough: 考えるだに恐ろしい. Also with a negative: 微動だにしない.|あの大地震がもう一度起きるなんて、想像する＿＿＿恐ろしい。|だに|Just imagining that great earthquake happening again is frightening.|Limited to a few verbs; ordinary "even" is さえ.
n1_sura|〜すら|ですら|N1|emphasis|even|even|N|すら|4|N|0|any|any|Often with a negative|n3_sae,n3_made_even,n1_dani|Written さえ: even the most basic case is true.|忙しくて、食事をする時間＿＿＿ない。|すら|I'm so busy I don't even have time to eat.|After a particle it becomes ですら or にすら.
n1_taritomo|〜たりとも|たりとも〜ない|N1|emphasis|not-even-one|not even (one)|number|たり,とも|4|N|-|any|any|一 plus counter, with a negative|n1_sura,n3_sae|Not a single unit: 一日たりとも, 一円たりとも.|この予算は、一円＿＿＿無駄にはできない。|たりとも|We cannot waste even a single yen of this budget.|Needs 一 plus a counter and a negative.
n1_nominarazu|〜のみならず|のみでなく|N1|addition|not-only|not only ... but also|plain-form,N|のみ|4|N|0|any|any|Second clause often も|n3_dake_dewa_naku,n2_ni_kagirazu,n2_bakari_ka|Written だけでなく: adds a wider scope.|この問題は日本＿＿＿、世界中で議論されている。|のみならず|This issue is debated not only in Japan but around the world.|はおろか adds an extreme, usually negative case; のみならず is neutral.
n1_wa_oroka|〜はおろか|はおろか|N1|addition|let-alone|let alone; not to mention|N|は|3|N|-|neg_result|any|Second part usually も or さえ with a negative|n2_dokoro_ka,n2_wa_mochiron,n1_nominarazu|The first item is too obvious to mention; the second, easier item is also not true.|私は海外旅行＿＿＿、国内旅行さえほとんどしたことがない。|はおろか|I've hardly travelled inside Japan, let alone abroad.|Cannot be used with a request or plan.
n1_mo_sarukoto_nagara|〜もさることながら|もさることながら|N1|addition|not-only-but-more|not only ... but (even more)|N|も|4|N|+|any|any|The second item gets the weight|n2_wa_mochiron,n1_nominarazu|Grants the first point and stresses the second: 味もさることながら、サービスも.|この店は味＿＿＿、店員の対応のよさも評判だ。|もさることながら|This shop is known not only for its food but also for its friendly staff.|はもちろん treats the first as obvious; もさることながら gives it credit too.
n1_wo_yoso_ni|〜をよそに|をよそに|N1|concession|disregard|in disregard of; regardless of (others' concern)|N|を,に|4|N|0|any|third_person_only|Nouns: 心配, 反対, 期待|n2_mo_kamawazu,n1_wo_monotomosezu,n2_ni_mo_kakawarazu|Ignores what others feel or say; usually about another person.|親の心配＿＿＿、息子は一人で旅に出た。|をよそに|Ignoring his parents' worries, the son went off travelling alone.|をものともせず is bravely overcoming a difficulty; をよそに is ignoring others.
n1_wo_monotomosezu|〜をものともせず(に)|をものともしないで|N1|concession|defy|in defiance of; undaunted by|N|を,も|4|N|+|fact_past|third_person_only|Nouns: 困難, けが, 悪天候|n1_wo_yoso_ni,n2_mo_kamawazu,n2_ni_mo_kakawarazu|Admires someone who overcame a hardship; not used about oneself.|彼はけが＿＿＿、最後まで走り抜いた。|をものともせず|Undaunted by his injury, he ran to the finish.|The speaker is not the subject.
n1_kara_aru|〜からある／〜からの|からする,からの|N1|extent-limit|at-least-amount|as much as; no less than|number|から|3|N|0|any|any|Size or weight; からする for prices|n3_kurai,n3_made_even|Stresses a large quantity: 10キロからある荷物.|彼は30キロ＿＿＿荷物を一人で運んだ。|からある|He carried a load weighing as much as 30 kilos by himself.|Prices use からする; numbers of people use からの.
n1_to_iu_tokoro_da|〜というところだ／〜といったところだ|といったところだ|N1|extent-limit|at-most|at most; about (not much)|N,number|と|3|N|0|any|any|Small number or modest level|n3_kurai,n2_ni_suginai|A modest amount or level, no more: せいぜい3日というところだ.|この仕事を始めて、まだ見習い＿＿＿。|というところだ|I've started this job, but I'm still only an apprentice, more or less.|というものだ is a judgement; というところだ gives a modest degree.
n1_ni_hikikae|〜に引き換え|に引きかえ|N1|comparison|sharp-contrast|in contrast to|N,plain-form|に|3|N|0|emotion_eval|any|Speaker's evaluation of the contrast|n3_nikurabete,n2_hanmen,n3_nitaishite|Contrasts two opposite things, often with praise for one and criticism for the other.|まじめな兄＿＿＿、弟は遊んでばかりいる。|に引き換え|Unlike his serious older brother, the younger one does nothing but play.|に比べて is neutral; に引き換え carries a judgement.
n1_ni_shita_tokoro_de|〜にしたところで／〜としたところで|にしたって,としたって|N1|concession|even-for|even for; even in the case of|N|に,ところ,で|3|N|-|any|any|Main clause is often negative|n2_ni_shiro,n2_ni_shitemireba,n1_to_iedomo|Even the person or thing named is no exception, usually to a negative point.|社長＿＿＿、この問題をすぐに解決するのは難しいだろう。|にしたところで|Even for the company president, solving this quickly would be hard.|たところで follows a verb (even if I do); にしたところで follows a noun.
n1_te_motomoto|〜てもともと|でもともと|N1|concession|nothing-to-lose|nothing to lose (if it fails)|V-te,na-adj|て,も|2|N|0|will_ok|same|Often ダメでもともと, shortened ダメもと|n2_te_de_mo,n3_te_mo_kamawanai|Failing leaves you where you started, so you may as well try.|断られて＿＿＿だから、思い切って頼んでみよう。|もともと|I've nothing to lose if they say no, so I'll just ask.|Not "originally" here; the meaning comes from the whole phrase.
n1_naradewa|〜ならでは|ならではの|N1|standpoint-evaluation|unique-to|unique to; only (X) can|N|なら,で,は|4|N|+|any|any|Usually ならではの + noun|n2_dake_atte,n3_rashii,n1_nakushite_wa|Something only this place or person can offer; praise.|この祭りには、京都＿＿＿の雰囲気がある。|ならでは|This festival has an atmosphere you only find in Kyoto.|らしい means "typical of"; ならでは means "no one else can".
n1_nakushite_wa|〜なくしては／〜なくして|なくして(は)|N1|condition|without|without (X, Y would not happen)|N|なく,して|4|N|-|neg_result|any|Main clause is negative or impossible|n2_nashi_ni,n2_nuki_de,n2_te_kara_denai_to|X is essential; without it the result could not exist.|皆さんの協力＿＿＿、この計画の成功はなかった。|なくしては|Without everyone's help, this plan would not have succeeded.|なしに can be neutral "without doing"; なくしては needs a negative main clause.
n1_mono_wo|〜ものを|ものを|N1|contrast|regret|if only; even though (it would have been)|plain-form|もの,を|3|N|-|emotion_eval|any|Often after ばいい or ばよかった|n3_ba_yokatta,n3_ba_noni,n2_mono_no|Regret or blame that something better was possible.|早く医者に行けばよかった＿＿＿、我慢したせいで悪くなった。|ものを|I should have gone to the doctor early, but I put up with it and it got worse.|ものの is a plain concession; ものを carries regret or reproach.
n1_tomonaku|〜ともなく／〜ともなしに|ともなしに|N1|appearance|without-intent|without really meaning to|V-dict|と,も|4|N|0|any|any|Same verb or a question word: 見るともなく, どこからともなく|n3_zu_ni,n2_koto_naku|Doing something absent-mindedly; also どこからともなく, "from somewhere".|聞く＿＿＿ラジオを聞いていたら、懐かしい曲が流れてきた。|ともなく|I was half listening to the radio when an old song came on.|ことなく means "without doing it at all"; ともなく means doing it without intent.
n1_ikan_de|〜いかんで／〜いかんによって(は)|いかんでは,いかんによっては|N1|condition|depends-on-formal|depending on|N+の,N|いかん,で|5|N|0|any|any|Formal; noun + の or noun directly|n2_shidai_2,n2_ni_oujite,n3_niyotte|Formal 次第: the outcome changes with the noun.|試験の結果＿＿＿、進学できるかどうかが決まる。|いかんで|Whether I can go on to the next stage depends on the exam results.|次第 is less formal; いかん is used in notices and documents.
n1_ikan_ni_kakawarazu|〜いかんにかかわらず／〜いかんによらず|いかんを問わず|N1|condition|regardless-formal|regardless of|N+の|いかん,に|5|N|0|any|any|Formal notices|n2_ni_kakawarazu,n2_wo_towazu,n1_ikan_de|Formal: the reason or result does not change the rule.|理由の＿＿＿、一度払った料金はお返しできません。|いかんにかかわらず|Regardless of the reason, fees once paid cannot be refunded.|いかんで means it does depend; いかんにかかわらず means it does not.
n1_wo_yoginaku_sareru|〜を余儀なくされる|を余儀なくさせる|N1|obligation|forced|be forced to; have no choice but|N|を|5|N|-|fact_past,neg_result|any|Nouns of action: 中止, 変更, 入院|n2_zaru_wo_enai,n2_hoka_nai|Circumstances force an unwanted action; news style.|台風のため、試合は中止＿＿＿。|を余儀なくされた|Because of the typhoon, the match had to be called off.|させる makes someone else do it; される is the one forced.
n1_wo_hete|〜を経て|を経た|N1|time|via-process|after going through; via|N|を,て|4|N|0|any|any|A stage or place passed through|n2_o_tooshite,n2_sue_ni|Passing through a process, period or place before the result.|長い議論＿＿＿、ようやく結論が出た。|を経て|After long discussion, a conclusion was finally reached.|を通して is a means or a whole period; を経て is a stage passed through.
n1_ni_sokushite|〜に即して|に即した|N1|standpoint-evaluation|in-line-with|in line with; in accordance with (facts, rules)|N|に,て|4|N|0|any|any|Nouns: 事実, 現状, 規則|n2_ni_sotte,n2_ni_motozuite,n1_ni_terashite|Acting in line with actual facts or rules.|規則＿＿＿処理してください。|に即して|Please handle it in accordance with the rules.|に沿って follows a plan or wish; に即して fits facts or rules.
n1_ni_terashite|〜に照らして|に照らすと,に照らせば|N1|standpoint-evaluation|in-light-of|in light of; judged against|N|に,て|4|N|0|any|any|Standard used to judge: 法律, 経験, 基準|n1_ni_sokushite,n2_ni_motozuite|Comparing a case with a standard to judge it.|法律＿＿＿判断すると、彼の行為は違法だ。|に照らして|Judged against the law, his act is illegal.|に基づいて builds something from a source; に照らして judges against it.
n1_wo_fumaete|〜を踏まえて|を踏まえ|N1|standpoint-evaluation|taking-into-account|based on; taking into account|N|を,て|4|N|0|will_ok|any|Results, opinions, past events|n2_wo_moto_ni,n2_ni_motozuite|Takes earlier facts into account before deciding the next step.|調査の結果＿＿＿、新しい計画を立てた。|を踏まえて|Taking the survey results into account, we drew up a new plan.|をもとに is the material; を踏まえて is what was considered.
n1_wa_iu_ni_oyobazu|〜は言うに及ばず|は言うまでもなく|N1|addition|needless-to-say|not to mention; needless to say|N|は|4|N|0|any|any|Second item often も|n2_wa_mochiron,n1_wa_oroka,n1_nominarazu|The first case is obvious; the main point is the second.|この歌手は、日本国内＿＿＿、海外でも人気がある。|は言うに及ばず|This singer is popular abroad, not to mention in Japan.|はおろか is followed by a negative; は言うに及ばず is usually positive.
n1_kirai_ga_aru|〜きらいがある|きらいがある|N1|tendency-change|bad-tendency|tend to (an undesirable habit)|V-dict,N+の|が|4|N|-|any|third_person_only|Present general habit|n3_gachi,n3_ppoi,n3_gimi|A bad natural tendency, said critically about others.|彼は物事を大げさに言う＿＿＿。|きらいがある|He has a tendency to exaggerate.|がち is often neutral and frequent; きらいがある is a criticism of character.
n1_zukume|〜ずくめ|ずくめの|N1|extent-limit|full-of|nothing but; full of|N|なし|3|N|0|any|any|Mostly good things; also 黒ずくめ|n2_mamire,n3_darake|Surrounded entirely by one kind of thing, often good.|今年はいいこと＿＿＿の一年だった。|ずくめ|This year was nothing but good things.|だらけ and まみれ are dirty or bad; ずくめ is usually positive.
n1_meku|〜めく|めいた,めいて|N1|appearance|signs-of|show signs of; -ish|N|なし|3|N|0|any|any|Nouns: 春, 冗談, 謎|n3_ppoi,n3_rashii,n2_ge|Begins to look like something: 春めく, 冗談めいた.|3月に入って、だいぶ春＿＿＿きた。|めいて|Now it's March, it has started to feel like spring.|らしい is typical; めく is a hint that is growing.
n1_buru|〜ぶる|ぶった,ぶらない|N1|appearance|pretend|act as if; put on airs|N,i-adj-stem|なし|2|N|-|any|third_person_only|Critical tone|n3_furi_o_suru,n1_meku|Puts on a manner one does not deserve: 学者ぶる, 上品ぶる.|彼はいつも学者＿＿＿話し方をする。|ぶった|He always talks as if he were a scholar.|ふりをする is any pretence; ぶる is showing off and sounds critical.
n1_to_aimatte|〜と相まって|と相まった|N1|addition|combined|combined with|N|と,て|4|N|0|any|any|Two factors producing a result together|n2_ni_kuwaete,n3_totomoni|Two factors together strengthen a result.|美しい景色が天気のよさ＿＿＿、最高の旅になった。|と相まって|The beautiful scenery, combined with the good weather, made it the best trip.|に加えて just adds; と相まって says they work together.
n1_to_iedomo|〜といえども|といえど|N1|concession|even-though-being|even though (being X)|N,plain-form|と,いえ,ども|5|N|0|any|any|Often たとえ or いかに before|n2_to_wa_ie,n1_de_are,n2_to_itte_mo|Even a person or case expected to be an exception is not one.|専門家＿＿＿、すべての質問に答えられるわけではない。|といえども|Even an expert cannot answer every question.|とはいえ joins sentences; といえども follows the noun it concedes.
n1_tote|〜とて|だとて|N1|concession|even-X|even (X); X too|N|と,て|4|N|0|any|any|Often 私とて, 今とて|n1_to_iedomo,n1_de_are|Literary "even X is no exception".|私＿＿＿、この結果に満足しているわけではない。|とて|I am not satisfied with this result either.|Mostly after people and time nouns; not a reason marker here.
n1_kai_mo_naku|〜かいもなく|甲斐もなく|N1|concession|in-vain|despite (effort, it was in vain)|N+の,V-ta|かい,も|4|N|-|fact_past,neg_result|any|Past result|n2_kai_ga_aru,n2_ni_mo_kakawarazu|An effort brought no result.|家族の必死の看病の＿＿＿、祖父は亡くなった。|かいもなく|Despite the family's devoted care, grandfather passed away.|かいがある means the effort paid off; かいもなく means it did not.
n1_shimatsu_da|〜始末だ|始末だ|N1|result|bad-end|end up (in a bad state)|V-dict,N|なし|3|N|-|fact_past,neg_result|third_person_only|Story of things getting worse|n2_ageku,n2_sue_ni,n1_ga_saigo|After repeated problems, a final bad result; critical.|彼は遅刻ばかりで、ついには大事な会議まで忘れる＿＿＿。|始末だ|He's always late, and in the end he even forgot an important meeting.|あげく needs a ta form before it; 始末だ closes the sentence.
n1_ga_saigo|〜が最後／〜たら最後|たら最後|N1|condition|point-of-no-return|once (X happens, there is no stopping)|V-ta|が|3|N|-|neg_result|any|Main clause: something that cannot be stopped|n2_kara_ni_wa,n3_tara_ta|Once it starts there is no going back, usually bad.|彼は一度寝た＿＿＿、朝まで何があっても起きない。|が最後|Once he's asleep, nothing will wake him until morning.|からには states a resolve; が最後 warns of an unstoppable result.
n1_nai_made_mo|〜ないまでも|ないまでも|N1|concession|even-if-not|even if not (as much as)|V-nai|まで,も|3|N|0|will_ok,any|any|Second clause: a smaller but real demand|n2_made_mo_nai,n2_semete|Not the full amount, but at least the lesser one.|毎日とは言わ＿＿＿、週に一度は運動したほうがいい。|ないまでも|I won't say every day, but you should exercise at least once a week.|までもない is "no need"; ないまでも is "even if not".
n1_te_wa_kanawanai|〜てはかなわない|ちゃかなわない|N1|emotion|cannot-stand|cannot stand; unbearable|V-te,i-adj|て,は|2|N|-|speaker_only|any|Complaint about a repeated situation|n2_te_naranai,n3_te_tamaranai|Complains that something is too much to put up with.|こう毎日暑くて＿＿＿。|はかなわない|I can't stand it being this hot every day.|てたまらない can be good or bad; てはかなわない is always a complaint.
n1_zu_ni_wa_okanai|〜ずにはおかない|ないではおかない|N1|result|inevitably-cause|will certainly (make someone feel)|V-nai-stem|ず,に,は|4|N|0|any|third_person_only|Subject is a thing; する becomes せずには|n2_zu_ni_wa_irarenai,n1_zu_ni_wa_sumanai|Something will inevitably cause a feeling or action in people.|この映画は見る人を感動させ＿＿＿。|ずにはおかない|This film cannot fail to move whoever watches it.|ずにはいられない is my own urge; ずにはおかない is what something does to others.
n1_zu_ni_wa_sumanai|〜ずにはすまない|ないではすまない|N1|obligation|unavoidable-duty|will have to; cannot get away without|V-nai-stem|ず,に,は|4|N|-|any|any|Social or moral necessity|n2_zu_ni_sumu,n2_zaru_wo_enai,n1_zu_ni_wa_okanai|Social circumstances make the action unavoidable.|人の物を壊したのだから、謝ら＿＿＿だろう。|ずにはすまない|You broke someone's things, so you'll have to apologise.|ずにすむ means you are spared; ずにはすまない means you are not.
n1_nimo_hodo_ga_aru|〜にもほどがある|にも程がある|N1|extent-limit|too-far|there is a limit to; too (much)|N,plain-form|に,も|2|N|-|emotion_eval|any|Criticism|n1_kiwamarinai,n4_sugiru|Criticism that something has gone beyond acceptable limits.|そんなうそをつくなんて、冗談＿＿＿。|にもほどがある|Telling a lie like that is going too far, even as a joke.|すぎる is neutral; にもほどがある is an angry reproach.
n1_to_wa|〜とは|とは|N1|emotion|surprise|that (X) of all things; to think that|plain-form,N|と,は|3|N|0|surprise|any|Often ends the sentence|n3_nante,n2_to_iu_mono_da|Surprise or shock at a fact.|あの静かな彼が、こんな大胆なことをする＿＿＿。|とは|To think that quiet man would do something so bold.|なんて often adds contempt; とは is surprise.
n1_te_shikarubeki|〜てしかるべきだ|てしかるべき|N1|obligation|naturally-should|ought to; would be natural to|V-te|て|4|N|0|emotion_eval|any|Speaker's opinion of what is proper|n3_beki,n2_te_touzen|States what is proper or reasonable; formal.|彼の努力は、もっと評価されて＿＿＿。|しかるべきだ|His efforts ought to be valued more.|べきだ is a direct duty; てしかるべきだ is what would be fitting.
n1_no_nan_no|〜のなんのって|のなんの|N1|extent-limit|so-much-spoken|so (much) it's unbelievable|plain-form|の,なんの|1|Y|0|emotion_eval|any|Casual spoken|n1_to_ittara_nai,n2_te_naranai|Casual: the degree was too great to describe.|あの店のラーメン、おいしいの＿＿＿。|なんのって|That shop's ramen is so good, you wouldn't believe it.|Spoken only; といったらない is written.
n1_ni_kakotsukete|〜にかこつけて|にかこつけ|N1|cause|pretext|using (X) as an excuse|N|に,て|4|N|-|any|any|Nouns: 仕事, 病気, 出張|n2_wo_kikkake_ni,n2_ni_tsuke|Uses something as a pretext for what one really wants to do.|彼は仕事＿＿＿、毎晩遅くまで飲み歩いている。|にかこつけて|Using work as an excuse, he goes out drinking until late every night.|をきっかけに is a real trigger; にかこつけて is a false excuse.
n1_wo_oshite|〜を押して|を押し切って|N1|concession|push-through|despite; pushing through|N|を,て|4|N|0|fact_past|any|Nouns: 病気, 反対, 無理|n1_wo_monotomosezu,n2_mo_kamawazu|Acts despite an obstacle, accepting the cost.|彼は病気＿＿＿会議に出席した。|を押して|He attended the meeting despite being ill.|をよそに ignores others' feelings; を押して pushes past one's own obstacle.
n1_ni_atte|〜にあって|にあっては,にあっても|N1|topic-regarding|in-situation|in (a situation, position)|N|に,て|5|N|0|any|any|Formal; a special situation or role|n2_ni_oite,n2_no_moto_de|Being in a particular situation or role, which affects the main clause.|困難な状況＿＿＿も、彼は冷静さを失わなかった。|にあって|Even in a difficult situation, he did not lose his calm.|において is neutral place or field; にあって stresses the special situation.
n1_ni_shite|〜にして|にして初めて|N1|time|only-at|only at (this point); even (X)|N|に,して|4|N|0|any|any|Often 〜にしてようやく, 〜にして初めて|n3_te_hajimete,n1_ni_itatte|Only at this stage or level did something happen; also "even X".|この技術は、研究を始めて10年＿＿＿ようやく完成した。|にして|This technology was finally completed only after ten years of research.|て初めて follows a verb; にして follows a noun such as a time or person.
n1_to_bakari_ni|〜とばかりに|と言わんばかりに|N1|appearance|as-if-saying|as if to say|plain-form|と,ばかり,に|3|N|0|fact_past|third_person_only|Quoted thought, then an action|n1_n_bakari,n2_ka_no_you_da,n3_marude|An action that shows a feeling without saying it.|彼は「もう帰れ」＿＿＿、ドアを開けた。|とばかりに|He opened the door as if to say "Go home now".|Describes someone else's visible attitude, not one's own.
n1_n_bakari|〜んばかりに／〜んばかりの|んばかりだ|N1|appearance|as-if-about-to|as if about to|V-nai|ん,ばかり|4|N|0|any|any|Nai stem plus ん; する becomes せんばかり|n1_to_bakari_ni,n2_ka_no_you_da|Something seems to be on the point of happening.|泣き出さ＿＿＿顔で、子どもは母親を探していた。|んばかりの|With a face on the verge of tears, the child looked for its mother.|The verb takes the nai stem: 泣き出さんばかり.
n1_mo_douzen|〜も同然だ|も同然の|N1|appearance|as-good-as|as good as; practically|N,V-ta|も|3|N|0|any|any|Judges a near-final state|n2_ka_no_you_da,n3_marude|Not literally true but practically the same.|5点差なら、この試合はもう勝った＿＿＿。|も同然だ|Five points ahead, this match is as good as won.|かのようだ is a likeness that is not true; も同然 is nearly true.
n1_naishi|〜ないし|ないしは|N1|example-listing|or-range|or; from ... to|N,number|なし|5|N|0|any|any|Written; documents and rules|n3_ka_nanika,n3_toka|Formal "or", or a range between two numbers.|申込書は、本人＿＿＿その家族が提出すること。|ないし|The application must be submitted by the applicant or a family member.|Not a negative: ないし means "or".
n1_atte_no|〜あっての|あってこその|N1|condition|depends-on-existence|(Y) exists only because of (X)|N|あって,の|4|N|+|any|any|N1 あっての N2|n1_nakushite_wa,n2_kara_koso|Y could not exist without X; often thanks to customers or supporters.|お客様＿＿＿商売ですから、サービスを大切にしています。|あっての|Our business exists only because of our customers, so we value service.|なくしては states the negative; あっての states the dependence positively.
n1_katagata|〜かたがた|かたがた|N1|purpose|combined-purpose|while also; partly to|N|なし|5|N|0|will_ok|same|Nouns of action: お礼, ご挨拶, 散歩|n2_gatera,n1_katawara|Formal: one trip serves two purposes, often a visit with a greeting.|近くまで参りましたので、ご挨拶＿＿＿お伺いしました。|かたがた|I was nearby, so I called in partly to pay my respects.|がてら is casual; かたがた is formal and used in letters.
n1_katawara|〜かたわら|かたわら|N1|time|side-activity|while also (as a side activity)|V-dict,N+の|なし|4|N|0|any|same|Long-term parallel activities|n1_katagata,n2_gatera,n5_nagara|Alongside a main job or role, someone regularly does something else.|彼は会社に勤める＿＿＿、小説を書いている。|かたわら|Besides working at a company, he writes novels.|ながら is two actions at the same moment; かたわら is two roles over time.
n1_gotoku|〜ごとく／〜ごとき|ごとし,ごとき|N1|appearance|like-written|like; as|N+の,V-dict,V-ta|なし|5|N|0|any|any|ごとく before verbs, ごとき before nouns; V+が ごとく|n3_toori_ni,n3_marude,n2_ka_no_you_da|Written ように: likeness or "as stated".|前に述べた＿＿＿、この計画にはいくつかの問題がある。|ごとく|As stated earlier, this plan has several problems.|ごとき before a person can also be humble or scornful: 私ごとき.
n1_koto_tote|〜こととて|こととて|N1|cause|apologetic-reason|because (as an excuse)|plain-form,N+の|こと,とて|5|N|-|any|any|Used with an apology|n2_mono_dakara,n1_toatte|Gives a reason when apologising or asking for understanding; old-fashioned.|慣れない＿＿＿、皆様にご迷惑をおかけしました。|こととて|Being new to this, I caused you all trouble.|ものだから is spoken; こととて is formal and literary.
n1_koto_nashi_ni|〜ことなしに|ことなしには|N1|condition|without-doing|without (doing)|V-dict|こと,なし,に|4|N|-|neg_result|any|Main clause often a negative or impossibility|n2_koto_naku,n1_nakushite_wa|Doing X is a necessary step; without it, no result.|努力する＿＿＿、成功はありえない。|ことなしに|Success is impossible without effort.|ことなく can be neutral; ことなしに usually means "not possible without".
n1_taru_mono|〜たるもの|たる|N1|standpoint-evaluation|as-a-proper|as a (true) X|N|たる|5|N|0|any|any|Followed by a duty: べきだ, なければならない|n1_tomo_aroo,n2_ue_wa|Someone in this role should behave in a fitting way.|教師＿＿＿、すべての生徒に公平でなければならない。|たるもの|A teacher should be fair to every pupil.|ともあろう criticises a failure; たるもの states the ideal.
n1_tsu_tsu|〜つ〜つ|つ〜つ|N1|example-listing|alternating|now ... now; back and forth|V-masu-stem|つ|3|N|0|any|any|Set pairs: 行きつ戻りつ, 持ちつ持たれつ|n5_tari_tari,n2_yara_yara|Two opposite actions alternate; set phrases.|二人のランナーは、抜き＿＿＿抜かれつの接戦を続けた。|つ|The two runners kept up a close race, overtaking and being overtaken.|たり〜たり is open; つ〜つ is mostly fixed pairs.
n1_de_nakute_nan_darou|〜でなくてなんだろう|でなくて何であろうか|N1|emphasis|nothing-but|if this is not X, what is|N|で,なくて|5|N|0|emotion_eval|any|Rhetorical; literary|n2_ni_hoka_naranai,n1_to_wa|Emotional assertion that it is exactly X.|命をかけて子どもを守る、これが愛＿＿＿。|でなくてなんだろう|Risking one's life to protect a child: if that is not love, what is?|にほかならない is logical; でなくてなんだろう is emotional and rhetorical.
n1_temae|〜手前|手前,手前もあって|N1|cause|face-saving|since (I said it, I must)|V-dict,V-ta,N+の|なし|3|N|0|will_ok,speaker_only|same|Main clause: what one must or cannot do|n2_ijou_wa,n2_kara_ni_wa|Because of how one looks to others, one must act a certain way.|「必ず行く」と言った＿＿＿、休むわけにはいかない。|手前|Having said I would definitely go, I can't skip it.|以上は is logic; 手前 is about face in front of others.
n1_to_omoikiya|〜と思いきや|と思いきや|N1|contrast|unexpected-result|I thought ... but|plain-form|と,思い|3|N|0|surprise|any|Result is the opposite|n2_katoomou,n2_tokoroga|The expectation turned out wrong.|今日は一日晴れる＿＿＿、午後から大雨になった。|と思いきや|I thought it would be sunny all day, but it poured from the afternoon.|かと思うと is a quick change observed; と思いきや is a wrong expectation.
n1_to_kitara|〜ときたら|ときては|N1|topic-regarding|complaint-topic|as for (complaint)|N|と,きたら|2|N|-|emotion_eval|any|Topic followed by criticism|n3_to_ieba,n3_tte|Brings up a topic to complain about it.|うちの息子＿＿＿、毎日ゲームばかりしている。|ときたら|As for my son, he does nothing but play games every day.|といえば is neutral; ときたら signals a complaint.
n1_to_miru_ya|〜とみるや|とみるや|N1|time|judge-and-act|as soon as (one saw that)|plain-form|と,みる,や|5|N|0|fact_past|third_person_only|Judgement then instant action|n1_ga_hayai_ka,n1_nari|Someone judges the situation and acts at once.|相手が弱っている＿＿＿、彼は一気に攻めた。|とみるや|Seeing his opponent was weakening, he attacked all at once.|が早いか is two events; とみるや is a judgement followed by action.
n1_tomo_aroo|〜ともあろう|ともあろうものが|N1|standpoint-evaluation|unbecoming|someone (of X's standing) should not|N|と,も|4|N|-|emotion_eval|third_person_only|Followed by a person noun and a criticism|n1_taru_mono,n1_tomo_naruto|Criticises someone whose position should have stopped them.|大臣＿＿＿人が、こんな発言をするとは。|ともあろう|To think a minister, of all people, would say such a thing.|たるもの states the ideal; ともあろう criticises the failure.
n1_nai_mono_demo_nai|〜ないものでもない|ないでもない|N1|possibility-judgment|not-impossible|it is not impossible that|V-nai|もの,でも|4|N|0|any|any|Grudging possibility|n3_nai_koto_wa_nai,n1_nai_made_mo|A grudging "maybe": not completely ruled out.|条件次第では、引き受け＿＿＿。|ないものでもない|Depending on the terms, I might take it on.|ないことはない is plain; ないものでもない is reluctant.
n1_nari_nari|〜なり〜なり|なり〜なり|N1|example-listing|either-or-suggestion|either ... or; ... or something|V-dict,N|なり|3|N|0|will_ok|any|Suggestions and requests|n2_ni_shiro_ni_shiro,n3_toka|Offers options as advice; the main clause is a request or suggestion.|分からなければ、先生に聞く＿＿＿辞書で調べるなりしなさい。|なり|If you don't understand, ask the teacher or look it up.|Not for past facts; for those use たり.
n1_ni_kataku_nai|〜にかたくない|に難くない|N1|possibility-judgment|easy-to-imagine|it is easy to (imagine)|V-dict,N|に|5|N|0|any|any|Nouns: 想像, 理解, 察する|n2_gatai,n5_yasui|Easily imagined or understood; formal.|彼がどれほど苦労したかは、想像＿＿＿。|にかたくない|It is not hard to imagine how much he struggled.|がたい means "hard to"; にかたくない means "not hard to".
n1_ni_nottotte|〜に則って|に則り,に則った|N1|standpoint-evaluation|according-to-rules|in accordance with (rules, customs)|N|に,て|5|N|0|any|any|Nouns: 法律, 伝統, 規則|n1_ni_sokushite,n2_ni_sotte|Follows a fixed standard such as a law or tradition.|大会はルール＿＿＿公正に行われた。|に則って|The tournament was run fairly according to the rules.|に即して fits real facts; に則って follows a written rule or tradition.
n1_wa_socchinoke|〜はそっちのけで|をそっちのけにして|N1|concession|neglecting|neglecting; ignoring (what one should do)|N|は,で|2|N|-|any|any|What should come first is ignored|n1_wo_yoso_ni,n2_wa_sate_oki|Ignores the important thing in favour of something else.|彼は勉強＿＿＿、ゲームに夢中になっている。|はそっちのけで|He's neglecting his studies and absorbed in games.|はさておき puts it aside for now; そっちのけ neglects it.
n1_ba_sore_made_da|〜ばそれまでだ|たらそれまでだ|N1|condition|all-is-lost|if ..., that is the end of it|V-ba|ば,まで|3|N|-|neg_result|any|Conditional then それまで|n1_made_da,n1_ga_saigo|If this one thing happens, all the effort is wasted.|いくらお金をためても、病気になれ＿＿＿。|ばそれまでだ|However much you save, if you fall ill that's the end of it.|までだ alone means "I'll just do it".
n1_majiki|〜まじき|まじき|N1|obligation|unacceptable-conduct|that should not be done (by X)|V-dict|まじき|5|N|-|emotion_eval|any|Pattern X にあるまじき N, X として許すまじき N|n1_bekarazu,n3_beki|Strong criticism of conduct unfit for a role.|生徒を殴るなど、教師にある＿＿＿行為だ。|まじき|Hitting a pupil is conduct a teacher must never engage in.|べからず ends a sentence; まじき comes before a noun.
n1_mono_to_omowareru|〜ものと思われる|ものとみられる|N1|conjecture-hearsay|official-inference|it is thought that|plain-form|もの,と|4|N|0|any|any|News and reports|n2_to_kangaerareru,n3_rashii|Objective, report-style inference.|犯人は窓から逃げた＿＿＿。|ものと思われる|The culprit is thought to have escaped through the window.|ものと思われる does not show the speaker's feelings; らしい is hearsay.
n1_wo_oite|〜をおいて(ほかに)〜ない|をおいてほかにない|N1|extent-limit|only-one|no one/nothing but|N|を,おいて|4|N|-|any|any|Followed by ほかに〜ない|n2_wo_nozoite,n3_shika_nai|Praises X as the only fitting choice.|この仕事を任せられるのは、彼＿＿＿ほかにいない。|をおいて|He is the only one I could entrust this job to.|を除いて just excludes; をおいて praises the one left.
n1_wo_motte_sureba|〜をもってすれば|をもってしたら|N1|condition|with-ability|with (X's ability), (it is possible)|N|を,もって|4|N|+|any|any|Positive possibility follows|n1_wo_motte,n1_wo_motte_shite_mo|With this power or skill, something becomes possible.|彼の実力＿＿＿、優勝も夢ではない。|をもってすれば|With his ability, winning the title is no dream.|をもってしても is the negative "even with".
n1_wo_motte_shite_mo|〜をもってしても|をもってしても|N1|concession|even-with|even with (X), (it is impossible)|N|を,もって,も|4|N|-|neg_result|any|Impossibility follows|n1_wo_motte_sureba,n2_ni_shiro|Even great power or skill cannot achieve it.|最新の医学＿＿＿、この病気を治すことはできない。|をもってしても|Even with the latest medicine, this disease cannot be cured.|をもってすれば is positive; をもってしても is negative.
n1_n_ga_tame|〜んがため(に)|んがための|N1|purpose|strong-purpose|in order to (at any cost)|V-nai|ん,が,ため|5|N|0|will_ok|same|Nai stem plus ん; する becomes せんがため|n1_beku,n4_tame_ni|Literary, strong determination to reach a goal.|試合に勝た＿＿＿、彼らは厳しい練習に耐えた。|んがため|They endured hard training in order to win the match.|ために is neutral; んがため shows desperate will.
n1_zu_tomo|〜ずとも|なくとも|N1|condition|even-without|even without (doing)|V-nai-stem|ず,とも|4|N|0|any|any|する becomes せずとも|n4_nakute_mo_ii,n3_zu_ni|Literary なくても.|わざわざ言わ＿＿＿、彼は分かっているはずだ。|ずとも|He should understand even if I don't spell it out.|ずに means "without doing"; ずとも means "even if one doesn't".
n1_to_areba|〜とあれば|とあっては|N1|condition|if-for|if it is (for X), (anything)|N,plain-form|と,あれば|4|N|0|will_ok|any|Main clause: willingness to do anything|n1_toatte,n4_nara|If it is for such a reason, one will do whatever is needed.|子どものため＿＿＿、親はどんなことでもする。|とあれば|If it's for their children, parents will do anything.|とあって is a cause in a real case; とあれば is a condition.
n1_nara_iza_shirazu|〜ならいざしらず|はいざしらず|N1|concession|exception-aside|it might be different for X, but|N|なら|4|N|0|emotion_eval|any|First an exception, then a criticism|n2_madashimo,n1_to_iedomo|Grants that an easier case could be excused, but not this one.|子ども＿＿＿、大人がこんな簡単なことも知らないとは。|ならいざしらず|A child might not know, but for an adult not to know something so simple...|ならまだしも is close; いざしらず is more literary.
n1_te_no_koto|〜てのこと|てのことだ|N1|cause|reason-behind|it is because (of considering)|V-te|て,の|3|N|0|any|any|Explains the thought behind an action|n2_kara_koso,n3_wake_da|States the consideration that led to an action.|彼が会社を辞めたのは、家族のことを考え＿＿＿だ。|てのこと|He left the company out of consideration for his family.|からこそ stresses the reason; てのこと explains the thinking behind it.
n1_ni_kamakete|〜にかまけて|にかまけ|N1|cause|preoccupied|being too busy with (to do other things)|N|に,て|3|N|-|neg_result|any|Main clause: something neglected|n1_wa_socchinoke,n1_ni_kakotsukete|Absorbed in one thing, one neglects something else.|仕事＿＿＿、家族との時間をおろそかにしていた。|にかまけて|Too wrapped up in work, I neglected time with my family.|にかこつけて is a false excuse; にかまけて is a real distraction.
n1_ni_todomarazu|〜にとどまらず|にとどまらない|N1|addition|beyond-scope|not limited to; extending beyond|N,plain-form|に|4|N|0|any|any|A scope that spreads wider|n1_nominarazu,n2_ni_kagirazu|Something spreads beyond its original range.|彼の活動は国内＿＿＿、海外にも広がっている。|にとどまらず|His activities are not limited to Japan; they've spread abroad.|に限らず is "not only X but all"; にとどまらず is growth beyond a range.
n1_te_mo_sashitsukaenai|〜ても差し支えない|ても差し支えありません|N1|request-permission|formal-permission|it is all right to; there is no problem if|V-te,N|て,も|5|N|0|any|any|Formal permission|n5_te_mo_ii,n3_te_mo_kamawanai|Formal "you may": used in rules, offices, business.|明日の会議は、欠席して＿＿＿。|も差し支えない|It is all right to be absent from tomorrow's meeting.|てもいい is casual; ても差し支えない is formal.
n1_demo_nandemo_nai|〜でもなんでもない|でも何でもない|N1|emphasis|not-at-all|not (X) at all|N,na-adj|でも,なんでも|2|N|-|any|any|Strong denial of a label|n3_wake_dewa_nai,n2_de_shika_nai|Flatly denies a description: 友だちでもなんでもない.|あの人はただの知り合いで、友だち＿＿＿。|でもなんでもない|That person is just an acquaintance, not a friend at all.|わけではない is partial; でもなんでもない is total.
n1_beki_tokoro_wo|〜べきところを|べきところ|N1|concession|should-have-but|when (I) should have|V-dict|べき,ところ,を|5|N|0|any|any|Apologies and thanks|n2_tokoro_wo,n3_beki|Polite: the proper action was not done, with apology or thanks.|本来ならこちらから伺う＿＿＿、お越しいただき恐縮です。|べきところを|I should have come to you, so I am grateful you came all this way.|ところを alone is "while you are busy"; べきところを admits what should have been done.
n1_you_mono_nara|〜(よ)うものなら|ようものなら|N1|condition|if-dare|if (one) dares to; if (one) should|V-vol|もの,なら|3|N|-|neg_result|any|Volitional form; bad result follows|n2_mono_nara,n1_ga_saigo|If one does this, something terrible will follow.|彼女に年齢を聞こう＿＿＿、ひどく怒られる。|ものなら|If you dare ask her age, she gets really angry.|Potential form + ものなら (行けるものなら) is "if I could"; volitional + ものなら is a warning.
n1_ni_wa_oyobanai|〜には及ばない|に及ばず|N1|request-permission|no-need-formal|there is no need to|V-dict,N|に,は|4|N|0|any|any|Polite refusal of trouble|n2_made_mo_nai,n1_ni_wa_ataranai|Politely tells someone not to bother.|わざわざ来ていただく＿＿＿。電話で十分です。|には及ばない|There's no need to come all the way. A phone call is enough.|には当たらない judges a reaction; には及ばない declines effort.
n1_to_wa_iu_mono_no|〜とはいうものの|とはいえ|N1|concession|admittedly|although; that said|plain-form,N|と,は,もの,の|3|N|0|any|any|Admits a fact, then a contrary reality|n2_to_wa_ie,n2_mono_no|Grants a fact, then says reality differs.|暦の上では春＿＿＿、まだ寒い日が続いている。|とはいうものの|Although it's spring on the calendar, the cold days continue.|ものの follows a clause directly; とはいうものの quotes a statement first.
n1_te_habakaranai|〜てはばからない|てはばからず|N1|emphasis|unhesitating|not hesitate to (say)|V-te|て|4|N|0|any|third_person_only|Verbs of saying: 言う, 公言する|n1_te_yamanai,n2_te_miseru|Says something boldly in public, often critical tone.|彼は自分が天才だと公言して＿＿＿。|はばからない|He doesn't hesitate to declare himself a genius.|てやまない is a lasting wish; てはばからない is open boldness.
n1_zuku|〜ずく(で)|ずくの|N1|cause|by-force-of|by (force of); purely for|N|で|3|N|-|any|any|Set nouns: 力, 金, 計算, 納得|n1_zukume,n3_niyotte|Doing something purely by one means: 力ずくで, 金ずくで, 納得ずく.|話し合いではなく、力＿＿＿相手を従わせようとした。|ずくで|They tried to make the other side obey by force rather than by talking.|ずくめ means "full of"; ずくで means "by means of".
n1_ni_kakatte_iru|〜にかかっている|にかかる|N1|condition|rests-on|depends on; rests on|N|に|3|N|0|any|any|Often 〜かどうかは〜にかかっている|n2_shidai_2,n1_ikan_de|The result rests entirely on this one factor.|成功するかどうかは、君の努力＿＿＿。|にかかっている|Whether you succeed rests on your own effort.|次第だ can be neutral; にかかっている stresses responsibility.
n1_dewa_aru_mai_shi|〜ではあるまいし|じゃあるまいし|N1|cause|not-as-if|it's not as if (you were X)|N,plain-form|で,は,まい,し|2|N|-|emotion_eval|any|Followed by advice or criticism|n3_wake_dewa_nai,n3_kuse_ni|Rejects an excuse: you are not X, so act properly.|子ども＿＿＿、自分のことは自分でしなさい。|ではあるまいし|You're not a child, so look after yourself.|くせに criticises a contradiction; ではあるまいし rejects an implied excuse.
n1_mono_to_suru|〜ものとする|ものとします|N1|obligation|rule-text|shall (be); it is understood that|V-dict,plain-form|もの,と|5|N|0|any|any|Contracts and regulations|n3_koto_rule,n3_koto_ni_natte_iru|Wording of rules and contracts.|会費は、毎月10日までに支払う＿＿＿。|ものとする|Membership fees shall be paid by the 10th of each month.|ことになっている describes an existing rule; ものとする lays one down.
n1_wo_ukete|〜を受けて|を受け|N1|cause|in-response|in response to; following|N|を,て|4|N|0|any|any|News style|n2_ni_kotaete,n2_wo_keiki_ni|An event or request leads to an official action.|住民の要望＿＿＿、市は公園を整備した。|を受けて|In response to residents' requests, the city improved the park.|に応えて meets an expectation; を受けて reacts to news or a request.
n1_koto_kono_ue_nai|〜ことこの上ない|この上ない|N1|extent-limit|nothing-more|extremely; nothing could be more|na-adj+な,i-adj|こと|5|N|0|emotion_eval|any|Adjective then こと|n1_kiwamarinai,n1_no_kiwami|The degree could not be higher; formal.|夜道を一人で歩くのは、危険な＿＿＿。|ことこの上ない|Walking alone at night is extremely dangerous.|極まりない follows the na-adjective directly; ことこの上ない needs な + こと.
n1_ikansen|いかんせん|いかんせん|N1|adverb|regrettably|unfortunately; there is no helping it|plain-form|なし|4|N|-|neg_result|any|Followed by a regrettable fact|n2_douse,n2_sekkaku|Wants to, but a fact prevents it.|やる気はあるのだが、＿＿＿時間が足りない。|いかんせん|I'm willing, but unfortunately there's not enough time.|せっかく is a wasted chance; いかんせん is an obstacle that cannot be helped.
n1_akumade|あくまで(も)|あくまでも|N1|adverb|to-the-end|to the end; strictly; purely|plain-form|なし|3|N|0|will_ok,any|any|Will: to the end. Statement: strictly|n3_kesshite,n2_douse|Persistent will, or "this is strictly only X".|これは＿＿＿私個人の意見です。|あくまで|This is strictly my own personal opinion.|決して needs a negative; あくまで does not.
n1_sazo|さぞ(かし)|さぞかし|N1|adverb|surely-imagine|surely; I can imagine how|plain-form|なし|3|N|0|any|third_person_only|With だろう or でしょう|n2_yohodo,n2_douyara|Imagines another person's feelings with sympathy.|一人で暮らすのは、＿＿＿寂しいことでしょう。|さぞ|Living alone must surely be lonely.|よほど infers from a result; さぞ imagines a feeling.
n1_yomoya|よもや|よもや〜まい|N1|adverb|surely-not|surely not; never (expected)|plain-form|なし|4|N|-|surprise|any|With a negative or まい|n3_masaka|Literary まさか: something thought impossible.|＿＿＿彼がうそをつくとは思わなかった。|よもや|I never imagined he would lie.|Needs a negative expression.
n1_hiite_wa|ひいては|ひいては|N1|adverb|by-extension|and by extension; and in turn|plain-form|なし|4|N|0|any|any|A small cause leading to a larger result|n2_sunawachi,n2_shikamo|Connects a smaller effect to a wider one.|一人一人の努力が、会社の成長、＿＿＿社会の発展につながる。|ひいては|Each person's effort leads to the company's growth, and in turn society's development.|すなわち restates; ひいては extends.
n1_tekkiri|てっきり|てっきり〜と思った|N1|adverb|wrong-assumption|I was sure (but wrong)|plain-form|なし|2|N|0|fact_past|any|With と思った, past|n3_masaka,n2_douyara|A firm belief that turned out wrong.|＿＿＿彼は独身だと思っていたが、結婚していた。|てっきり|I was sure he was single, but he was married.|どうやら is a current guess; てっきり is a past mistaken belief.
n1_mashite|まして(や)|ましてや|N1|adverb|much-less|let alone; much less|plain-form|なし|3|N|0|any|any|First clause an easier case with でも or さえ|n2_ni_mo_mashite,n1_wa_oroka|If even the easier case fails, the harder one certainly does.|大人でも難しい問題だから、＿＿＿子どもには無理だ。|まして|It's hard even for adults, let alone children.|にもまして means "more than"; まして means "let alone".
n1_naosara|なおさら|なおのこと|N1|adverb|all-the-more|all the more|plain-form|なし|2|N|0|any|any|Reason, then stronger degree|n2_nao,n2_kaette|The degree increases because of a reason.|禁止されると、＿＿＿やりたくなる。|なおさら|When it's banned, you want to do it all the more.|かえって is an opposite result; なおさら is a stronger one.
n1_aete|あえて|あえて〜ない|N1|adverb|dare|dare to; deliberately|plain-form|なし|3|N|0|will_ok|any|Deliberate choice of the hard option|n2_sekkaku,n2_kaette|Chooses to do something difficult or risky on purpose.|反対されるのを承知で、＿＿＿その道を選んだ。|あえて|Knowing I'd be opposed, I deliberately chose that path.|With a negative, あえて〜ない means "not go so far as to".
n1_onozuto|おのずと|おのずから|N1|adverb|naturally|naturally; of itself|plain-form|なし|4|N|0|any|any|Result comes without effort|n2_shidai_ni,n2_douse|A result arises naturally from the situation.|毎日練習を続ければ、結果は＿＿＿ついてくる。|おのずと|If you keep practising every day, the results will come naturally.|次第に is gradual; おのずと is without forcing.
n1_tomosureba|ともすれば|ともすると|N1|adverb|tend-to|tend to; be apt to|plain-form|なし|4|N|-|any|any|With がち or やすい|n3_gachi,n1_kirai_ga_aru|Something tends to happen if one is not careful.|忙しいと、＿＿＿健康のことを忘れがちだ。|ともすれば|When busy, you tend to forget about your health.|An adverb that pairs with がち, not a replacement for it.
n1_magai|〜まがい|まがいの|N1|appearance|imitation|imitation; resembling (bad)|N|なし|3|N|-|any|any|Usually まがいの + noun|n1_meku,n3_ppoi|Looks like something bad or fake: 詐欺まがい.|高い健康食品を売りつける、詐欺＿＿＿商売だ。|まがいの|It's a business close to fraud, pushing expensive health foods.|めく is a hint; まがい means close to a fake or a crime.
n1_jimiru|〜じみる|じみた|N1|appearance|tinged-bad|look like; smack of (bad)|N|なし|3|N|-|emotion_eval|any|Nouns: 子ども, 年寄り, 所帯|n1_meku,n3_ppoi|Has an unwanted look or feel: 子どもじみた.|いい大人が、そんな子ども＿＿＿ことを言うな。|じみた|You're a grown adult, don't say such childish things.|っぽい is neutral; じみる is negative.
n1_gurumi|〜ぐるみ|ぐるみで|N1|extent-limit|whole-group|together with all of; whole|N|なし|3|N|0|any|any|Nouns: 家族, 町, 会社|n1_zukume,n3_zutsu|The whole unit takes part together.|この地域は、町＿＿＿で祭りを盛り上げている。|ぐるみ|The whole town works together to make the festival lively.|ずくめ is "full of"; ぐるみ is "all of a group together".
n1_wo_shite|〜をして(〜させる)|をして〜しめる|N1|other|make-someone|make (someone) (do)|N|を,して|5|N|0|any|any|With a causative verb|n4_causative|Literary: marks the person made to do something.|彼の演説は、聴衆＿＿＿涙を流させた。|をして|His speech moved the audience to tears.|A plain causative uses に or を; をして is literary.
n1_koto_da_shi|〜ことだし|ことだし|N1|cause|light-reason|since; as (one reason)|plain-form|こと,し|2|N|0|will_ok|any|Followed by a suggestion|n3_shi,n2_koto_dakara|Gives one light reason for a suggestion.|雨もやんだ＿＿＿、そろそろ出かけよう。|ことだし|Since the rain has stopped, let's head out.|ことだから judges a person's character; ことだし gives a situational reason.
n1_to_wa_urahara|〜とは裏腹に|と裏腹に|N1|contrast|opposite|contrary to; quite unlike|N|と,は|4|N|0|any|any|Words or expectation versus reality|n2_ni_hanshite,n2_hanmen|Reality is the opposite of words, feelings or expectations.|明るい言葉＿＿＿、彼の顔は悲しそうだった。|とは裏腹に|Despite his cheerful words, his face looked sad.|に反して contrasts with a forecast; 裏腹 often contrasts words and feelings.
n1_nai_tomo_kagiranai|〜ないとも限らない|ないとも限りません|N1|possibility-judgment|might|it might (happen); there is a chance|V-nai|と,も|3|N|0|any|any|Warning; followed by advice|n3_towa_kagiranai,n1_nai_mono_demo_nai|A possibility one should prepare for.|事故が起き＿＿＿から、十分に気をつけてください。|ないとも限らない|An accident could happen, so please be very careful.|とは限らない is "not always"; ないとも限らない is "might well".
n1_wo_mae_ni|〜を前に(して)|を前にして|N1|time|facing|before; facing|N|を,に|3|N|0|any|any|An event close at hand|n2_ni_sakidatte,n2_ni_atatte|With an important event coming up.|入学試験＿＿＿、緊張で眠れない。|を前に|With the entrance exam just ahead, I'm too nervous to sleep.|に先立って is a preparation; を前に is the feeling or state just before.
n1_ni_shinobinai|〜に忍びない|に忍びず|N1|emotion|cannot-bring-oneself|cannot bring oneself to|V-dict|に|4|N|-|speaker_only|same|Pity or guilt|n1_ni_taenai,n2_kaneru|Too painful or pitiful to do.|まだ使えるものを捨てる＿＿＿。|に忍びない|I can't bring myself to throw away things that are still usable.|かねる is "unable for circumstances"; 忍びない is emotional reluctance.
n1_ikani|いかに〜ても|いかに〜とも,いかに〜ようと|N1|concession|however-much|however (much); no matter how|plain-form|なし|4|N|0|any|any|Paired with ても, とも or ようと|n3_tatoe_temo,n1_you_ga|Written どんなに: however great the degree, the result holds.|＿＿＿急いでも、もう最終電車には間に合わない。|いかに|However much we hurry, we won't make the last train.|たとえ marks a hypothetical case; いかに marks a degree.
n1_ka_no_gotoku|〜かのごとく|かのごとき|N1|appearance|as-if-written|as if|plain-form|か,の|5|N|0|any|any|Written かのように|n2_ka_no_you_da,n1_gotoku|Describes behaviour as if something were true when it is not.|彼はすべてを知っている＿＿＿話した。|かのごとく|He spoke as if he knew everything.|ごとく alone is "as stated"; かのごとく is "as if, though not true".
n1_koto_no_nai_you|〜ことのないよう(に)|ことのないように|N1|purpose|prevent|so as not to; so that ... never|V-dict|こと,の,ない,よう|4|N|0|will_ok|any|Notices and instructions|n4_you_ni_purpose,n2_koto_naku|Formal ないように: preventing something from happening.|二度と同じ失敗をする＿＿＿、十分注意してください。|ことのないよう|Please take great care so the same mistake never happens again.|ことなく means "without"; ことのないよう means "so that it does not".
n1_zu_ni_oku|〜ずにおく|ないでおく|N1|intention-will|leave-undone|deliberately not do; leave undone|V-nai-stem|ず,に|3|N|0|will_ok|same|Deliberate choice|n4_te_oku,n3_zu_ni|Chooses not to do something, for a reason.|彼を傷つけたくないので、本当のことは言わ＿＿＿。|ずにおいた|I didn't want to hurt him, so I chose not to tell him the truth.|ずに alone is "without doing"; ずにおく is a deliberate decision.
n1_sobireru|〜そびれる|そびれた|N1|result|miss-chance|miss the chance to|V-masu-stem|なし|2|N|-|fact_past|any|Usually past|n1_sokoneru,n2_kaneru|Meant to do it but the chance slipped by.|忙しくて、昼ご飯を食べ＿＿＿。|そびれた|I was so busy I missed lunch.|そこねる can also be failure through a mistake; そびれる is a missed timing.
n1_sokoneru|〜そこねる／〜そこなう|そこなう|N1|result|fail-to|fail to; miss|V-masu-stem|なし|3|N|-|fact_past|any|Usually past|n1_sobireru,n2_kaneru|Failed to do what one intended, or did it badly.|寝坊して、いつものバスに乗り＿＿＿。|そこねた|I overslept and missed my usual bus.|With 見る, 聞く it means "missed seeing/hearing".
n1_dewa_sumasarenai|〜ではすまされない|ではすまない|N1|obligation|no-excuse|cannot be excused by|N,plain-form|で,は|4|N|-|any|any|Often after 知らなかった or 冗談|n1_zu_ni_wa_sumanai,n2_zu_ni_sumu|An excuse is not enough; responsibility remains.|社会人なのだから、知らなかった＿＿＿。|ではすまされない|You're a working adult, so "I didn't know" won't do.|ずにはすまない follows a verb; ではすまされない follows an excuse.
n1_to_ii|〜といい〜といい|といい〜といい|N1|example-listing|both-evaluation|both ... and; whether ... or|N|と,いい|3|N|0|emotion_eval|any|Two examples, then an overall judgement|n3_mo_ba_mo,n2_yara_yara,n1_to_iwazu|Picks two aspects to support a judgement.|味＿＿＿値段といい、この店は申し分ない。|といい|In both taste and price, this shop leaves nothing to be desired.|といわず〜といわず means "everywhere"; といい〜といい supports an evaluation.
n1_to_iwazu|〜といわず〜といわず|といわず|N1|example-listing|everywhere|whether X or Y, all over|N|と,いわず|4|N|0|any|any|Two parts standing for the whole|n1_to_ii,n2_ni_kagirazu|Not limited to the two items: all of it.|子どもたちは、手＿＿＿足といわず、泥だらけだった。|といわず|The children were covered in mud, hands, feet, everywhere.|といい〜といい judges; といわず〜といわず means "all over".
n1_to_shita_koto_ga|〜としたことが|としたことが|N1|emotion|self-reproach|for someone like (me) to|N|と,した|3|N|-|fact_past,emotion_eval|any|Usually about oneself|n1_tomo_aroo,n1_to_kitara|Surprise and regret at an unusual mistake by someone careful.|私＿＿＿、大事な書類を家に忘れてきてしまった。|としたことが|How could I, of all people, leave the important papers at home?|ともあろう usually criticises others; としたことが often blames oneself.
n1_nai_mono_ka|〜ないものか|ないものだろうか|N1|intention-will|longing|can't (something) be done; I wish|V-nai|もの,か|3|N|0|speaker_only|any|Often なんとか or どうにか before|n2_mono_ka,n3_ba_ii|Strong wish that something could be made to happen.|なんとかこの問題を解決でき＿＿＿。|ないものか|I wish there were some way to solve this problem.|ものか alone is a strong refusal; ないものか is a wish.
n1_yue|〜ゆえ(に)|ゆえの|N1|cause|written-reason|because of; due to|plain-form,N+の,N|ゆえ|5|N|0|any|any|Written; also 〜がゆえに|n3_tame_cause,n3_seide|Formal written cause.|若さ＿＿＿の失敗だから、そう責めないでほしい。|ゆえ|It was a mistake born of youth, so please don't blame him too much.|せいで blames; ゆえに is neutral and written.
n1_wo_kaerimizu|〜を顧みず|も顧みず|N1|concession|disregard-risk|without regard for; risking|N|を|4|N|0|fact_past|third_person_only|Nouns: 危険, 身, 家族|n2_mo_kamawazu,n1_wo_monotomosezu|Acts without regard for one's own safety or others.|彼は危険＿＿＿、川に飛び込んで子どもを助けた。|を顧みず|Without regard for the danger, he jumped into the river and saved the child.|をものともせず beats a difficulty; を顧みず ignores a risk.
n1_wo_ii_koto_ni|〜をいいことに|をいいことにして|N1|cause|take-advantage|taking advantage of|N,plain-form|を|3|N|-|emotion_eval|third_person_only|Critical tone|n1_ni_kakotsukete,n2_wo_kikkake_ni|Uses a situation selfishly; the speaker disapproves.|先生がいないの＿＿＿、生徒たちは騒いでいる。|をいいことに|Taking advantage of the teacher's absence, the pupils are making a racket.|をきっかけに is neutral; をいいことに is critical.
n1_beku_shite|〜べくして|べくして〜た|N1|result|bound-to|as was bound to (happen)|V-dict|べく,して|5|N|0|fact_past|any|Same verb repeated: 起こるべくして起こった|n1_beku,n2_ni_soui_nai|The result was inevitable.|この事故は、起こる＿＿＿起こったのだ。|べくして|This accident was bound to happen.|べく alone is purpose; べくして is inevitability.
n1_dewa_nakarou_ka|〜ではなかろうか|のではなかろうか|N1|conjecture-hearsay|written-guess|isn't it (the case that); perhaps|plain-form,N|で,は,か|5|N|0|any|any|Written opinion|n2_no_dewa_nai_darou_ka,n1_mono_to_omowareru|Literary form of ではないだろうか; a cautious opinion.|この計画には、少し無理があるの＿＿＿。|ではなかろうか|Perhaps this plan is a little unrealistic.|Same meaning as ではないだろうか, more literary.
n1_uchi_ni_hairanai|〜うちに入らない|うちには入らない|N1|extent-limit|hardly-counts|hardly counts as|N+の,plain-form|うち,に|2|N|-|any|any|Low evaluation of an amount|n2_de_shika_nai,n2_ni_suginai|Too little to be called X.|1キロ歩いたくらいでは、運動の＿＿＿。|うちに入らない|Walking a kilometre hardly counts as exercise.|にすぎない is "only"; うちに入らない is "doesn't qualify".
n1_tameshi_ga_nai|〜ためしがない|ためしはない|N1|tendency-change|never-once|never once (has)|V-ta|が|2|N|-|emotion_eval|third_person_only|Critical about a habit|n5_koto_ga_aru,n3_koto_wa_nai|Complains that something has never happened.|彼は約束の時間を守った＿＿＿。|ためしがない|He has never once been on time.|ことがない is neutral; ためしがない is a complaint.
n1_tomo_tsukanai|〜とも〜ともつかない|ともつかず|N1|appearance|unclear-which|neither clearly X nor Y|V-dict,N|と,も|4|N|0|any|any|Two opposites, then ともつかない|n1_to_ii,n4_ka_dou_ka|It is hard to tell which of two it is.|彼は、賛成＿＿＿反対ともつかない返事をした。|とも|He gave an answer that was neither clearly for nor against.|か〜か is a plain choice; ともつかない says it is unclear.
n1_kagon_dewa_nai|〜と言っても過言ではない|と言っても言い過ぎではない|N1|emphasis|no-exaggeration|it is no exaggeration to say|plain-form,N|と,言って,も|4|N|0|any|any|Strong evaluation|n2_to_iu_mono_da,n2_ni_hoka_naranai|Asserts a strong claim as justified.|この発見は、今世紀最大の発見だ＿＿＿。|と言っても過言ではない|It is no exaggeration to call this the greatest discovery of the century.|というものだ is a general judgement; 過言ではない defends a strong claim.
n1_ni_iwasereba|〜に言わせれば|に言わせると|N1|standpoint-evaluation|in-the-view-of|in (X's) view|N|に|3|N|0|any|any|A personal opinion follows|n2_ni_shitemireba,n3_ni_yoru_to|Reports someone's personal opinion, often different from others'.|母＿＿＿、最近の若者は我慢が足りないそうだ。|に言わせれば|In my mother's view, young people these days lack patience.|によると is a source of information; に言わせれば is an opinion.
n1_te_mo_kirenai|〜ても〜きれない|てもしきれない|N1|extent-limit|cannot-enough|cannot (do) enough|V-te|て,も|3|N|0|speaker_only|same|Same verb repeated: 感謝してもしきれない|n3_kiru,n2_kiri_ga_nai|However much one does it, it is never enough.|皆さんには、いくら感謝して＿＿＿。|もしきれない|I can never thank you all enough.|きりがない is endless; ても〜きれない is never enough.
n1_to_oboshiki|〜とおぼしき|とおぼしい|N1|conjecture-hearsay|seemingly|apparently; seemingly|N,plain-form|と|5|N|0|any|any|Before a noun|n1_mono_to_omowareru,n3_rashii|Written: seems to be X, judging by appearance.|犯人＿＿＿男が、防犯カメラに映っていた。|とおぼしき|A man who appeared to be the culprit was caught on the security camera.|らしい can be hearsay; とおぼしき is from appearance.
n1_hazumi_de|〜はずみで|はずみに|N1|time|by-impetus|in the moment of; as a result of (sudden)|V-ta,N+の|で|3|N|0|fact_past|any|Accidental result|n1_hyoushi_ni,n2_totan|An unexpected result from a sudden movement.|転んだ＿＿＿、携帯を落としてしまった。|はずみで|When I fell, I dropped my phone.|とたん is timing; はずみで is cause by momentum.
n1_hyoushi_ni|〜拍子に|拍子で|N1|time|at-the-moment|just as; at the moment of|V-ta,N+の|に|3|N|0|fact_past|any|Accidental result|n1_hazumi_de,n2_totan|An accident happens at the instant of an action.|立ち上がった＿＿＿、机に頭をぶつけた。|拍子に|As I stood up, I hit my head on the desk.|はずみで and 拍子に are close; 拍子に stresses the exact moment.
n1_gurai_no_mono_da|〜ぐらいのものだ|くらいのものだ|N1|extent-limit|only-x|only (X); X is about the only|N|ぐらい,の|3|N|0|any|any|Picks out the single case|n1_wo_oite,n3_shika_nai|X is about the only case that fits.|こんな無理を頼めるのは、君＿＿＿。|ぐらいのものだ|You're about the only person I could ask such a favour of.|をおいて is formal praise; ぐらいのものだ is conversational.
n1_nari_tomo|〜なりとも|なりと|N1|extent-limit|at-least-a-little|even a little; at least|N,number|なり,とも|5|N|0|will_ok|any|Small amounts: 少し, 一目|n2_semete,n1_taritomo|Wants at least a minimal amount; humble.|少し＿＿＿お役に立てれば幸いです。|なりとも|I would be glad to be of even a little help.|たりとも needs a negative; なりとも is positive.
n1_ba_koso|〜ばこそ|ばこそ|N1|cause|precisely-because|precisely because|V-ba,i-adj-ba|ば,こそ|4|N|+|any|any|Often 〜ばこそ〜のだ|n2_kara_koso,n2_te_koso|Stresses a positive reason behind an action.|君のことを思え＿＿＿、厳しく言うのだ。|ばこそ|It's precisely because I care about you that I'm being strict.|からこそ is common; ばこそ is literary.
n1_koso_sure|〜こそすれ|こそあれ|N1|contrast|if-anything|if anything (X), never (Y)|V-masu-stem,N|こそ,すれ|5|N|0|any|any|Followed by a negative: 〜ことはない|n3_koso,n2_te_koso|Denies Y firmly while granting X as the only possibility.|彼を助けたのだから、感謝され＿＿＿、恨まれる理由はない。|こそすれ|I helped him, so if anything I should be thanked, never resented.|こそ alone stresses; こそすれ contrasts with a denial.
n1_zu_mo_gana|〜ずもがな|言わずもがな|N1|emphasis|needless|needless to (say)|V-nai-stem|ず,も,がな|5|N|0|any|any|Almost always 言わずもがな|n1_wa_iu_ni_oyobazu,n2_made_mo_nai|Literary: so obvious it needs no saying.|言わ＿＿＿のことだが、試験中の私語は禁止だ。|ずもがな|It goes without saying, but talking during the exam is forbidden.|Fixed phrase; not productive with other verbs.
n1_wo_zentei_ni|〜を前提に(して)|を前提として|N1|condition|premise|on the premise of; assuming|N|を,に|4|N|0|any|any|Nouns: 結婚, 合格, 採用|n1_wo_fumaete,n2_wo_moto_ni|An assumed condition on which something is planned.|二人は結婚＿＿＿付き合っている。|を前提に|The two are dating with marriage in mind.|を踏まえて uses known facts; を前提に assumes a future condition.
n1_ni_kangamite|〜にかんがみ(て)|に鑑み|N1|standpoint-evaluation|in-view-of|in view of; considering|N|に|5|N|0|will_ok|any|Official decisions|n1_ni_terashite,n1_wo_fumaete|Official: a decision taken in view of a situation.|現在の状況＿＿＿、今年のイベントは中止といたします。|にかんがみ|In view of the current situation, this year's event is cancelled.|に照らして judges against a standard; にかんがみ is grounds for a decision.
n1_wo_ki_ni|〜を機に|を機として|N1|time|occasion-start|taking (X) as an opportunity|N|を,に|4|N|0|will_ok|any|Life events: 就職, 結婚, 退職|n2_wo_keiki_ni,n2_wo_kikkake_ni|A turning point used to start something new.|就職＿＿＿、一人暮らしを始めた。|を機に|I started living alone when I got a job.|きっかけ can be accidental; を機に is a chosen turning point.
n1_wa_moto_yori|〜はもとより|はもとより|N1|addition|of-course|not only ... but also; of course|N|は|4|N|+|any|any|Second item often も|n2_wa_mochiron,n1_wa_iu_ni_oyobazu|Formal はもちろん.|この映画は、子ども＿＿＿大人も楽しめる。|はもとより|This film can be enjoyed by adults, not to mention children.|はおろか leads to a negative; はもとより leads to a positive.
n1_mo_nani_mo|〜もなにも|も何も|N1|emphasis|obviously|what do you mean (X); of course|plain-form,N|も|1|Y|0|any|any|Casual reply that repeats the question word|n1_demo_nandemo_nai,n1_to_wa|Brushes aside a question because the answer is obvious.|「パーティーに行きたい？」「行きたい＿＿＿、ずっと楽しみにしていたんだ。」|もなにも|"Do you want to go to the party?" "Want to? I've been looking forward to it for ages."|Spoken; repeats the other person's word.
n1_sube_ga_nai|〜すべがない|すべもない,なすすべもなく|N1|possibility-judgment|no-means|there is no way to|V-dict|が|4|N|-|any|any|Often なすすべもなく|n2_you_ga_nai,n1_bekumo_nai|No method is available.|連絡する＿＿＿、ただ待つしかなかった。|すべがなく|There was no way to contact them, so we could only wait.|ようがない is a common equivalent; すべがない is written.
n1_houdai|〜放題|放題だ|N1|extent-limit|unrestrained|as much as one likes; unchecked|V-masu-stem,N|なし|2|N|0|any|any|Also 荒れ放題, 言いたい放題|n2_ppanashi,n3_darake|Without limit, either a deal or something left unchecked.|このレストランは、2000円で食べ＿＿＿だ。|放題|At this restaurant it's all you can eat for 2,000 yen.|っぱなし is left as it is; 放題 is without limits.
n1_wo_itowazu|〜をいとわず|もいとわず|N1|concession|not-mind|not minding; willing to bear|N,V-dict|を|4|N|+|any|any|Hardship nouns: 苦労, 手間|n1_wo_kaerimizu,n2_mo_kamawazu|Willingly accepts trouble for a goal.|彼は苦労＿＿＿、人のために働いた。|をいとわず|He worked for others, never minding the hardship.|を顧みず ignores a risk; をいとわず accepts trouble gladly.
n1_kagiri_de_wa|〜限りでは|限り|N1|standpoint-evaluation|as-far-as|as far as (I know)|V-dict,V-ta|限り,で,は|3|N|0|any|any|Verbs: 知る, 聞く, 見る, 調べる|n2_kagiri,n3_ni_yoru_to|Limits a statement to one's own knowledge.|私が知っている＿＿＿、彼は正直な人だ。|限りでは|As far as I know, he is an honest person.|によると cites a source; 限りでは limits the scope.
n1_to_iu_mono_period|〜というもの|というものは|N1|time|whole-period|for the whole (period)|N|と,いう|3|N|0|any|any|Length of time: ここ一週間, この三日間|n2_te_kara_to_iu_mono,n2_te_irai|Stresses a whole stretch of time with an unusual state.|ここ一週間＿＿＿、ほとんど寝ていない。|というもの|For the past whole week, I've barely slept.|てからというもの follows a verb; というもの follows a time phrase.
n1_ni_kakete_oath|〜にかけて(誓う)|にかけても|N1|intention-will|on-my-honour|on (my honour); staking|N|に,かけて|4|N|0|will_ok,speaker_only|same|Nouns: 名誉, 命, プライド|n2_ni_kakete_wa,n3_ni_kakete|Stakes something precious on a promise.|私の名誉＿＿＿、必ずこの約束を守ります。|にかけて|On my honour, I will keep this promise.|にかけては is "when it comes to"; にかけて here is swearing by something.
n1_ku_mo_nan_to_mo_nai|〜くもなんともない|くもなんともない|N1|emphasis|not-at-all-adj|not (adj) at all|i-adj-ku|も,なんとも|2|N|-|any|any|i-adj ku form|n1_demo_nandemo_nai,n3_wake_dewa_nai|Flatly denies an adjective.|あの映画は、怖く＿＿＿。|もなんともない|That film isn't scary in the slightest.|With nouns and na-adjectives use でもなんでもない.
n1_demo_shitara|〜でもしたら|でもしようものなら|N1|condition|if-something-bad|if (something bad) were to happen|V-masu-stem|でも|2|N|-|neg_result|any|Followed by 大変だ or a warning|n1_you_mono_nara,n4_tara_1|Warns of a bad outcome if something should happen.|雨にぬれて風邪でもひき＿＿＿大変だから、傘を持っていきなさい。|でもしたら|It'd be terrible if you caught a cold in the rain, so take an umbrella.|Takes the masu stem: ひきでもしたら.
n1_koto_ukeai|〜こと請け合いだ|こと請け合い|N1|possibility-judgment|guaranteed|it is guaranteed that|V-dict,i-adj|こと|3|N|+|any|any|Speaker's strong assurance|n2_ni_soui_nai,n3_ni_chigai_nai|Guarantees a result to the listener; often in recommendations.|この映画を見れば、感動する＿＿＿。|こと請け合いだ|Watch this film and you're guaranteed to be moved.|に違いない is the speaker's conviction; こと請け合い is a promise to the listener.
n1_dearou|〜であろう|であろうか|N1|conjecture-hearsay|written-conjecture|probably; will likely|plain-form,N|で|5|N|0|any|any|Written だろう|n4_darou,n1_dewa_nakarou_ka|Formal written conjecture.|この技術は、いずれ社会を大きく変える＿＿＿。|であろう|This technology will likely transform society in time.|After a verb, plain だろう is also written; であろう is more formal.
n1_beshi|〜べし|べき,べからず|N1|obligation|literary-must|must; should (literary)|V-dict|べし|5|N|0|any|any|Sentence-final, written; する becomes すべし|n3_beki,n1_bekarazu|Classical command or duty in mottos and notices.|学生は、よく学び、よく遊ぶ＿＿＿。|べし|Students must study hard and play hard.|べき modifies a noun; べし ends the sentence.
n1_zaru|〜ざる|ざる|N1|other|literary-negative|not (literary, before a noun)|V-nai-stem|なし|5|N|-|any|any|する becomes せざる|n2_nu,n2_zaru_wo_enai|Classical negative modifying a noun: 知られざる, 欠くべからざる.|これは、あまり知られ＿＿＿名作だ。|ざる|This is a little-known masterpiece.|ぬ is the other literary negative before nouns; ざる is more formal.
n1_hodo_no_koto_dewa_nai|〜ほどのことではない|ほどのことでもない|N1|extent-limit|not-worth|it is not serious enough to|V-dict|ほど,の|3|N|-|any|any|Small matter|n2_made_mo_nai,n1_ni_wa_ataranai|Not serious enough to warrant the action.|少し熱があるだけで、医者に行く＿＿＿。|ほどのことではない|It's just a slight fever, not worth going to the doctor for.|までもない is "no need"; ほどのことではない says the matter is too small.
n1_te_nokeru|〜てのける|てのけた|N1|result|pull-off|pull off (something hard) with ease|V-te|て|3|N|+|fact_past|third_person_only|Often やってのける, 言ってのける|n2_te_miseru,n3_kiru|Accomplishes something difficult with ease, or says something bold.|彼は難しい仕事を、簡単にやって＿＿＿。|のけた|He pulled off the difficult job with ease.|てみせる is a show of will; てのける stresses ease.
```

### S2 CONFUSABLE_GROUPS
N1 groups. Generated for this app on 2026-12-11 and reviewed by a second reader on 2026-12-11 (milestone M7).
```
group_id|pattern_ids|dimension_that_differs|rule|test_sentence_jp|answer_id|why_others_fail
n1g01|n1_sobakara,n1_ga_hayai_ka,n1_nari|meaning|そばから = each time it is done it is undone again; が早いか and なり describe one event followed at once by another.|掃除した＿＿＿、子どもたちがまた部屋を散らかす。|n1_sobakara|n1_ga_hayai_ka:describes one past event, not a habit that keeps undoing itself; n1_nari:needs the dictionary form and a single past action
n1g02|n1_ga_hayai_ka,n2_totan,n1_sobakara|connection|が早いか takes the dictionary form for one past event; とたん needs the ta-form; そばから is for something that keeps being undone.|彼は給料を受け取る＿＿＿、競馬場へ向かった。|n1_ga_hayai_ka|n2_totan:needs the ta-form (受け取ったとたん); n1_sobakara:means it is undone again and again, not one event
n1g03|n1_wo_kawakiri_ni,n1_wo_kagiri_ni,n1_wo_yoso_ni|meaning|を皮切りに = starting with X, a series follows; を限りに marks the last time, after which something stops.|東京公演＿＿＿、全国十都市を回るツアーが始まる。|n1_wo_kawakiri_ni|n1_wo_kagiri_ni:marks an end, but the tour is starting; n1_wo_yoso_ni:means ignoring other people's feelings or a situation
n1g04|n1_ni_sakigakete,n1_wo_kawakiri_ni,n1_wo_kagiri_ni|meaning|に先駆けて = ahead of X; を皮切りに = X is the first of a series; を限りに = X is the last time.|一般発売＿＿＿、会員向けの先行販売が行われる。|n1_ni_sakigakete|n1_wo_kawakiri_ni:would make the general sale come first, but the members' sale is earlier; n1_wo_kagiri_ni:marks an end point
n1g05|n1_toatte,n1_tomo_naruto,n1_to_omoikiya|main_clause|とあって = because of this special circumstance, and the main clause is what was seen; ともなると states a general expectation; と思いきや needs a result against expectation.|人気歌手が来る＿＿＿、会場の前には朝から長い列ができていた。|n1_toatte|n1_tomo_naruto:states what is generally expected at a level, not one past scene; n1_to_omoikiya:needs an unexpected result, but the queue is expected
n1g06|n1_kirai_ga_aru,n1_ni_kataku_nai,n1_beku|meaning|きらいがある = has an unwelcome tendency; にかたくない goes with 想像・理解; べく = in order to, and needs a following action.|彼は物事を悲観的に考える＿＿＿。|n1_kirai_ga_aru|n1_ni_kataku_nai:only follows 想像する or 理解する, meaning "easy to imagine"; n1_beku:means "in order to" and cannot end the sentence
n1g07|n1_wo_kinjienai,n1_te_yamanai,n1_no_itari|connection|を禁じ得ない follows a feeling noun (同情・怒り・涙); てやまない needs the te-form; の至り goes with set nouns like 光栄・恐縮.|被害者の話を聞いて、同情＿＿＿。|n1_wo_kinjienai|n1_te_yamanai:needs the te-form of a verb (願ってやまない); n1_no_itari:only after set nouns such as 光栄 or 若気
n1g08|n1_kiwamarinai,n1_no_itari,n1_meku|meaning|極まりない follows a na-adjective and means "extremely", usually negative; の至り is for set nouns such as 光栄; めく means "showing signs of".|彼の運転は危険＿＿＿。|n1_kiwamarinai|n1_no_itari:only after set nouns such as 光栄 or 恐縮; n1_meku:means "taking on the air of" (春めく), not a degree
n1g09|n1_no_itari,n1_zukume,n1_meku|meaning|の至り = the utmost, after set nouns like 光栄・恐縮・若気.|このような賞をいただき、光栄＿＿＿です。|n1_no_itari|n1_zukume:means "nothing but" (黒ずくめ), not a degree; n1_meku:means "showing signs of", not "the utmost"
n1g10|n1_zukume,n3_darake,n1_meku|meaning|ずくめ = nothing but X, all over or all through (黒ずくめ・いいことずくめ); だらけ = full of unwanted things.|彼はいつも黒＿＿＿の服装で現れる。|n1_zukume|n3_darake:for unwanted things that cover or fill (傷だらけ), not a chosen colour; n1_meku:means "showing signs of" (春めく)
n1g11|n1_meku,n1_jimiru,n1_buru|meaning|めく = taking on signs of a season or quality (春めく); じみる = looking like something unwelcome (子どもじみる); ぶる = putting on airs (偉ぶる).|春＿＿＿日差しが心地よい。|n1_meku|n1_jimiru:negative, for 子ども・年寄り・所帯, not a season; n1_buru:means "acting as if", used for 偉い or いい子
n1g12|n1_wa_oroka,n1_mo_sarukoto_nagara,n1_wo_yoso_ni|polarity|はおろか = X goes without saying, not even Y, usually with a negative; もさることながら adds a further good point.|彼は漢字＿＿＿、ひらがなさえ書けない。|n1_wa_oroka|n1_mo_sarukoto_nagara:praises X and adds a further good point, not a negative; n1_wo_yoso_ni:means ignoring people's feelings or a situation
n1g13|n1_mo_sarukoto_nagara,n1_ni_hikikae,n1_wo_yoso_ni|meaning|もさることながら = X is good, and Y as well or even more; に引き換え contrasts two different things.|この店は料理の味＿＿＿、店員の接客もすばらしい。|n1_mo_sarukoto_nagara|n1_ni_hikikae:needs a contrast, but both points are good; n1_wo_yoso_ni:means "ignoring", which makes no sense with taste
n1g14|n1_wo_yoso_ni,n1_ni_kakotsukete,n1_wo_ukete|meaning|をよそに = carrying on regardless of other people's worry or of a situation.|親の心配＿＿＿、息子は毎晩遅くまで遊び歩いている。|n1_wo_yoso_ni|n1_ni_kakotsukete:means "using X as an excuse", and the worry is no excuse; n1_wo_ukete:means "in response to", but going out is not a response to the worry
n1g15|n1_wo_ii_koto_ni,n1_wo_kaerimizu,n1_wo_ukete|meaning|をいいことに = taking unfair advantage of a situation; を顧みず = without regard for a risk or person; を受けて = in response to news or a decision.|先生が見ていないの＿＿＿、生徒たちは騒ぎ始めた。|n1_wo_ii_koto_ni|n1_wo_kaerimizu:takes a risk or a person one should care about (危険・家族), not a chance; n1_wo_ukete:for a formal response to news or a decision
n1g16|n1_ni_kakotsukete,n1_wo_kaerimizu,n1_ni_sokushite|meaning|にかこつけて = using X as a pretext for something else.|出張＿＿＿、彼は実家に寄ってきた。|n1_ni_kakotsukete|n1_wo_kaerimizu:means "without regard for" a danger or a person; n1_ni_sokushite:means "in line with" facts or rules
n1g17|n1_dani,n1_sura,n1_taritomo|connection|だに follows 想像する・考える・聞く (or 夢にだに); すら follows a noun; たりとも follows one plus a counter.|事故の様子は、想像する＿＿＿恐ろしい。|n1_dani|n1_sura:follows a noun (想像すら), not a dictionary-form verb; n1_taritomo:needs one plus a counter (一日たりとも)
n1g18|n1_sura,n1_dani,n1_taritomo|connection|すら = even, after a noun; だに only after verbs like 想像する; たりとも after one plus a counter.|彼は自分の名前＿＿＿書けない。|n1_sura|n1_dani:only after verbs like 想像する or in set phrases such as 微動だに; n1_taritomo:needs one plus a counter (一字たりとも)
n1g19|n1_taritomo,n1_dani,n1_katagata|connection|たりとも follows one plus a counter, with a negative: not even one.|試験まで、一日＿＿＿休むわけにはいかない。|n1_taritomo|n1_dani:only after verbs like 想像する or in 微動だに; n1_katagata:means "while also doing" (散歩かたがた), not "even one"
n1g20|n1_ga_saigo,n1_you_mono_nara,n1_ba_sore_made_da|connection|が最後 follows the ta-form: once X happens, there is no way back; ようものなら needs the volitional form; ばそれまでだ needs the ba-form and ends the sentence.|彼に秘密を話した＿＿＿、次の日には町中に知れ渡る。|n1_ga_saigo|n1_you_mono_nara:needs the volitional form (話そうものなら); n1_ba_sore_made_da:needs the ba-form (話せば) and ends the sentence
n1g21|n1_to_omoikiya,n1_to_bakari_ni,n1_to_wa|main_clause|と思いきや needs a result against what one expected.|今日は晴れる＿＿＿、午後から大雨になった。|n1_to_omoikiya|n1_to_bakari_ni:means "as if to say", describing a gesture; n1_to_wa:expresses shock and needs a comment such as 驚いた, not a following event
n1g22|n1_to_bakari_ni,n1_n_bakari,n1_to_omoikiya|connection|とばかりに follows a quote or the plain form: as if to say; んばかりに needs the nai-stem (言わんばかりに).|彼女は「もう帰って」＿＿＿、ドアを指さした。|n1_to_bakari_ni|n1_n_bakari:needs the nai-stem of a verb (と言わんばかりに); n1_to_omoikiya:needs an unexpected result, not a gesture
n1g23|n1_to_kitara,n1_tomo_aroo,n1_de_are|meaning|ときたら = complaining about someone or something close; ともあろう needs a following noun (者・人); であれ = whatever X is.|うちの兄＿＿＿、休みの日は一日中ゲームばかりしている。|n1_to_kitara|n1_tomo_aroo:must be followed by a noun such as 者 or 人; n1_de_are:means "whatever it is", which makes no sense here
n1g24|n1_tomo_aroo,n1_to_kitara,n1_naradewa|connection|ともあろう sits directly before a noun (者・人・企業) and leads to criticism of a lapse.|警察官＿＿＿者が、飲酒運転をするとは。|n1_tomo_aroo|n1_to_kitara:cannot sit before a noun, it opens a complaint; n1_naradewa:needs の before a noun and praises something unique
n1g25|n1_taru_mono,n1_tomo_aroo,n1_to_kitara|main_clause|たるもの states what a person in a role ought to be (〜べきだ・なければならない).|教師＿＿＿、生徒の手本でなければならない。|n1_taru_mono|n1_tomo_aroo:must be followed by a noun such as 者 and criticises a lapse; n1_to_kitara:complains about someone, it does not state a duty
n1g26|n1_made_da,n1_ni_wa_ataranai,n1_ni_wa_oyobanai|meaning|までだ = if so, I will simply do X; には当たらない and には及ばない say X is not called for.|バスがないなら、歩いて帰る＿＿＿。|n1_made_da|n1_ni_wa_ataranai:means "it is not worth (surprise or praise)"; n1_ni_wa_oyobanai:means "there is no need", but with no bus walking is needed
n1g27|n1_ni_tariru,n1_beku,n1_zu_mo_gana|connection|に足る follows the dictionary form and can describe a noun: worth doing; べく cannot describe a noun (that is べき).|彼は信頼する＿＿＿人物だ。|n1_ni_tariru|n1_beku:means "in order to" and cannot describe a noun; n1_zu_mo_gana:means "better left unsaid" and follows the nai-stem
n1g28|n1_beku,n1_n_ga_tame,n1_bekarazu|connection|べく follows the dictionary form: in order to; んがため needs the nai-stem; べからず is a prohibition.|留学資金を貯める＿＿＿、彼は毎晩アルバイトをしている。|n1_beku|n1_n_ga_tame:needs the nai-stem (貯めんがため); n1_bekarazu:means "must not", as on notices
n1g29|n1_yomoya,n1_tekkiri,n1_sazo|meaning|よもや + negative = surely not, I never thought; てっきり = I was sure (wrongly); さぞ + だろう = surely (imagining feelings).|＿＿＿彼が犯人だとは思わなかった。|n1_yomoya|n1_tekkiri:goes with 思っていた (a mistaken belief), not 思わなかった; n1_sazo:needs a guess ending such as だろう
n1g30|n1_tekkiri,n1_yomoya,n1_sazo|meaning|てっきり = I was sure that, and it turned out wrong.|＿＿＿晴れると思っていたのに、雨が降ってきた。|n1_tekkiri|n1_yomoya:needs a negative or まい (よもや…とは思わなかった); n1_sazo:needs a guess ending such as だろう
n1g31|n1_sazo,n1_tekkiri,n1_yomoya|meaning|さぞ + でしょう・だろう = imagining someone's feelings: it must have been.|一人で海外に引っ越すなんて、＿＿＿不安だったでしょう。|n1_sazo|n1_tekkiri:means "I was sure (wrongly)" and goes with 思っていた; n1_yomoya:needs a negative (よもや…まい)
n1g32|n1_aete,n1_onozuto,n1_tomosureba|meaning|あえて = deliberately, though it is hard or unwelcome; おのずと = naturally, by itself; ともすれば = apt to (something undesirable).|反対されるのを承知で、＿＿＿本当のことを言った。|n1_aete|n1_onozuto:means "naturally, by itself", not a deliberate choice; n1_tomosureba:means "apt to", for an unwanted tendency
n1g33|n1_onozuto,n1_aete,n1_tomosureba|meaning|おのずと = it comes about naturally, without effort.|何度も読めば、＿＿＿意味がわかってくる。|n1_onozuto|n1_aete:means "deliberately", which clashes with understanding coming by itself; n1_tomosureba:means "apt to", for an unwanted tendency
n1g34|n1_gurumi,n1_zukume,n1_meku|meaning|ぐるみ = the whole group together (家族ぐるみ・町ぐるみ).|この地域では町＿＿＿で祭りの準備をする。|n1_gurumi|n1_zukume:means "nothing but" (黒ずくめ), not the whole group; n1_meku:means "showing signs of" (春めく)
n1g35|n1_houdai,n1_zukume,n1_gurumi|connection|放題 follows the masu-stem: as much as one likes; ずくめ and ぐるみ follow nouns.|この店は二千円で食べ＿＿＿だ。|n1_houdai|n1_zukume:follows a noun (黒ずくめ); n1_gurumi:follows a noun (家族ぐるみ)
n1g36|n1_to_wa,n1_to_omoikiya,n1_toatte|meaning|とは = shock: X, of all things; と思いきや needs a following unexpected event; とあって gives a cause for an observed scene.|あの真面目な彼が遅刻する＿＿＿、信じられない。|n1_to_wa|n1_to_omoikiya:needs a result against expectation, not a comment; n1_toatte:gives a cause for a scene (人が集まった), not a feeling of shock
n1g37|n1_ni_hikikae,n1_to_wa_urahara,n1_mo_sarukoto_nagara|meaning|に引き換え contrasts two different people or things; とは裏腹に contrasts words or expectations with what really happens.|兄が社交的なの＿＿＿、弟はおとなしい。|n1_ni_hikikae|n1_to_wa_urahara:contrasts what is said or expected with reality, not two people; n1_mo_sarukoto_nagara:adds a second good point instead of a contrast
n1g38|n1_to_wa_urahara,n1_wo_yoso_ni,n1_mo_sarukoto_nagara|meaning|とは裏腹に = the opposite of what was said, hoped or expected.|「大丈夫」という言葉＿＿＿、彼女の顔は不安そうだった。|n1_to_wa_urahara|n1_wo_yoso_ni:means ignoring others' worry or a situation; n1_mo_sarukoto_nagara:adds a second point of praise
n1g39|n1_atte_no,n1_naradewa,n1_ga_saigo|meaning|あっての = Y exists only thanks to X; ならでは needs の before a noun and praises what is unique to X.|お客様＿＿＿商売です。|n1_atte_no|n1_naradewa:needs の before a noun (ならではの) and means "unique to"; n1_ga_saigo:follows the ta-form
n1g40|n1_nai_made_mo,n1_nai_tomo_kagiranai,n1_nai_mono_demo_nai|meaning|ないまでも = even if not X, at least Y; ないとも限らない = it might happen; ないものでもない = it is not impossible.|毎日とは言わ＿＿＿、週に一度は連絡してほしい。|n1_nai_made_mo|n1_nai_tomo_kagiranai:means "it might happen" and ends a sentence; n1_nai_mono_demo_nai:means "not impossible" and ends a sentence
```

### S13 HOW_TO_TELL_APART
N1 pairs. Generated for this app on 2026-12-11 and reviewed by a second reader on 2026-12-11 (milestone M7).
```
a|b|tell
n1_ga_hayai_ka|n1_nari|Both mean "the instant X, Y". なり needs the same subject in both clauses and describes someone else's sudden act (帰るなり部屋に閉じこもった); が早いか allows two subjects (ベルが鳴るが早いか生徒が飛び出した).
n1_ga_hayai_ka|n2_totan|とたん takes the ta-form and the second event is unplanned (立ったとたん倒れた); が早いか takes the dictionary form too and the second act is often deliberate and quick.
n1_sobakara|n2_totan|とたん is one event; そばから repeats: every time X is done it is undone at once (覚えたそばから忘れる).
n1_wo_kagiri_ni|n1_wo_kawakiri_ni|を限りに marks the last time, after which something stops (今日を限りに禁煙); を皮切りに marks the first of a series that then spreads (東京を皮切りに全国で).
n1_wo_kagiri_ni|n1_wo_motte|Both can mark an end. をもって is the formal announcement word (本日をもって閉店) and can also mean "by means of"; を限りに stresses a personal decision to stop after this point.
n1_ni_sakigakete|n1_wo_kawakiri_ni|に先駆けて = before X, ahead of others (一般公開に先駆けて); を皮切りに = X itself is the first event and others follow.
n1_toatte|n1_tomo_naruto|とあって explains a one-off scene that was observed (セールとあって混んでいた); ともなると states what is generally true once a level is reached (社長ともなると忙しい).
n1_kiwamarinai|n1_no_kiwami|極まりない follows a na-adjective for something extreme and usually bad (失礼極まりない); の極み follows a noun, often a feeling or state (贅沢の極み・疲労の極み).
n1_no_itari|n1_no_kiwami|の至り sticks to a few set nouns (光栄の至り・恐縮の至り・若気の至り); の極み is freer and names the peak of a state.
n1_wo_kinjienai|n1_te_yamanai|を禁じ得ない: a feeling rises that one cannot hold back (同情を禁じ得ない), after a noun; てやまない: a lasting wish or feeling of one's own (願ってやまない), after the te-form.
n1_ni_wa_ataranai|n1_ni_wa_oyobanai|には当たらない: the reaction is not justified (驚くには当たらない, 非難するには当たらない); には及ばない: the action is unnecessary, often polite (お越しいただくには及びません).
n1_ni_taeru|n1_ni_tariru|に堪える: stands up to (鑑賞に堪える・使用に堪える); に足る: deserves, is enough for (信頼に足る・尊敬するに足る).
n1_dani|n1_sura|すら = even, after a noun (名前すら書けない); だに is written and fixed: after 想像する・考える・聞く, or in 微動だにしない and 夢にだに.
n1_sura|n1_taritomo|すら = even this basic thing; たりとも follows one plus a counter with a negative (一円たりとも無駄にしない).
n1_wa_oroka|n1_mo_sarukoto_nagara|はおろか: X goes without saying, and the sentence is usually negative or extreme (漢字はおろかひらがなも書けない); もさることながら praises X and adds Y (味もさることながら量も多い).
n1_wa_oroka|n1_nominarazu|のみならず is a neutral written "not only... but also"; はおろか puts X as obvious and Y as the striking case, usually negative.
n1_wo_yoso_ni|n1_wo_monotomosezu|をよそに ignores other people's worry or a situation, often with criticism (親の心配をよそに); をものともせず overcomes a hardship, with admiration (嵐をものともせず).
n1_wo_monotomosezu|n1_wo_oshite|をものともせず treats the hardship as nothing; をおして knowingly pushes on despite it (病をおして出席した), with effort.
n1_wo_ii_koto_ni|n1_ni_kakotsukete|をいいことに exploits a situation that happens to favour one (留守をいいことに); にかこつけて uses something as a pretext to justify one's act (出張にかこつけて観光する).
n1_ga_saigo|n1_you_mono_nara|が最後 (ta-form): once X happens, a bad result is certain; ようものなら (volitional): if X should happen, something terrible follows, a warning about a hypothesis.
n1_to_omoikiya|n1_to_bakari_ni|と思いきや: I thought X, but the opposite happened; とばかりに: acting as if saying X (待ってましたとばかりに).
n1_to_bakari_ni|n1_n_bakari|とばかりに follows a quote or plain form (今だとばかりに); んばかりに follows the nai-stem (泣き出さんばかりに) and means "almost".
n1_to_kitara|n1_tomo_aroo|ときたら complains about someone or something close (うちの犬ときたら); ともあろう sits before 者・人 and says someone of that standing should know better.
n1_tomo_aroo|n1_taru_mono|ともあろう criticises a lapse (教師ともあろう者が); たるもの states the duty of the role (教師たるもの、手本であるべきだ).
n1_made_da|n1_ba_sore_made_da|までだ (dictionary form): if so, I will simply do X; ばそれまでだ (ba-form): if X happens, it is all over.
n1_kirai_ga_aru|n1_shimatsu_da|きらいがある is a standing bad tendency (悲観的に考えるきらいがある); 始末だ is the bad end of a series of events (ついに家出する始末だ).
n1_beku|n1_n_ga_tame|Both mean "in order to". べく follows the dictionary form (する becomes するべく or すべく); んがため follows the nai-stem (勝たんがため) and is even stiffer.
n1_beku|n1_beku_shite|べく = in order to; べくして = as was bound to (起こるべくして起こった).
n1_meku|n1_jimiru|めく = showing signs of, neutral (春めく・皮肉めく); じみる = looking like something unwelcome (子どもじみる・所帯じみる).
n1_zukume|n3_darake|ずくめ = nothing but, often chosen or good (黒ずくめ・いいことずくめ); だらけ = covered or full of something unwanted (泥だらけ・ミスだらけ).
n1_gurumi|n1_zukume|ぐるみ = the whole group together (家族ぐるみ); ずくめ = filled with nothing but one thing.
n1_tekkiri|n1_yomoya|てっきり: I was sure of X, and it was wrong (てっきり休みだと思っていた); よもや + negative: I never imagined X (よもや負けるとは思わなかった).
n1_aete|n1_onozuto|あえて: deliberately, against difficulty or expectation; おのずと: naturally, without effort.
n1_ni_hikikae|n1_to_wa_urahara|に引き換え contrasts two different people or things (兄に引き換え弟は); とは裏腹に contrasts words, looks or hopes with reality (言葉とは裏腹に).
n1_to_iedomo|n1_tote|Both mean "even X". といえども is formal and wide (大臣といえども); とて is literary and often in とて例外ではない or 私とて.
n1_nai_made_mo|n1_nai_tomo_kagiranai|ないまでも: even if not X, at least Y (毎日とは言わないまでも); ないとも限らない: it might happen, so be careful.
n1_sobireru|n1_sokoneru|そびれる: missed the chance to do it (言いそびれる); そこねる can also mean failing at it or spoiling it (機嫌をそこねる・書きそこねる).
n1_hazumi_de|n1_hyoushi_ni|Both are "in the moment of". 拍子に is the physical instant (転んだ拍子に); はずみで also covers momentum or impulse (話のはずみで).
```

### S5 STAR_ORDERING
N1 items. Generated for this app on 2026-12-11 and reviewed by a second reader on 2026-12-11 (milestone M7).
```
item_id|sentence_with_4_slots|chunk_A|chunk_B|chunk_C|chunk_D|correct_order|star_answer|key_pattern_id|hint
n1s01|息子は＿1＿ ＿2＿ ★ ＿4＿遊びに出かけた。|置く|帰ってきて|かばんを|が早いか|B-C-A-D|A|n1_ga_hayai_ka|が早いか follows the dictionary form 置く; かばんを is the object of 置く.
n1s02|父は私の＿1＿ ★ ＿3＿ ＿4＿しまった。|部屋に|なり|顔を見る|こもって|C-B-A-D|B|n1_nari|私の needs 顔; なり follows the dictionary form 見る; こもって leads into しまった.
n1s03|年のせいか、新しい単語を＿1＿ ＿2＿ ★ ＿4＿。|忘れて|そばから|覚えた|しまう|C-B-A-D|A|n1_sobakara|単語を needs a verb: 覚えた; そばから follows it; 忘れてしまう ends the sentence.
n1s04|今日＿1＿ ＿2＿ ★ ＿4＿した。|を限りに|やめる|たばこを|ことに|A-C-B-D|B|n1_wo_kagiri_ni|今日 takes を限りに; たばこを is the object of やめる; ことにした ends it.
n1s05|このバンドは＿1＿ ★ ＿3＿ ＿4＿予定だ。|皮切りに|東京公演を|全国を|回る|B-A-C-D|A|n1_wo_kawakiri_ni|N を皮切りに is one unit; 全国を回る describes 予定.
n1s06|彼の説明は、＿1＿ ＿2＿ ★ ＿4＿ものではなかった。|足る|納得|皆が|するに|C-B-D-A|D|n1_ni_tariru|皆が納得する is the clause; に足る follows the dictionary form and describes もの.
n1s07|戦争で家族を失った＿1＿ ＿2＿ ★ ＿4＿。|禁じ得ない|涙を|話を聞いて|人の|D-C-B-A|B|n1_wo_kinjienai|失った describes 人; 涙を禁じ得ない closes the sentence.
n1s08|皆様の＿1＿ ★ ＿3＿ ＿4＿。|やみません|願って|ご健康と|ご多幸を|C-D-B-A|D|n1_te_yamanai|AとBを願って; てやみません is the polite ending.
n1s09|客に＿1＿ ＿2＿ ★ ＿4＿。|態度は|あの店員の|失礼極まりない|対する|D-B-A-C|A|n1_kiwamarinai|客に対する describes the staff member's 態度; 極まりない ends the sentence.
n1s10|彼は＿1＿ ★ ＿3＿ ＿4＿書けない。|ひらがな|はおろか|さえ|漢字|D-B-A-C|B|n1_wa_oroka|はおろか follows the harder item (漢字); the easier one takes さえ.
n1s11|この旅館は＿1＿ ＿2＿ ★ ＿4＿すばらしい。|料理|もさることながら|景色も|露天風呂からの|A-B-D-C|D|n1_mo_sarukoto_nagara|N もさることながら; 露天風呂からの describes 景色.
n1s12|彼は＿1＿ ＿2＿ ★ ＿4＿出た。|よそに|周囲の|旅に|心配を|B-D-A-C|A|n1_wo_yoso_ni|周囲の心配をよそに is one unit; 旅に出た closes it.
n1s13|この本は＿1＿ ★ ＿3＿ ＿4＿やめられない。|最後|読み始めた|途中で|が|B-D-A-C|D|n1_ga_saigo|V-ta が最後 is one unit; 途中でやめられない is the result.
n1s14|＿1＿ ＿2＿ ★ ＿4＿上手だった。|初めてだから|と思いきや|下手だろう|意外に|A-C-B-D|B|n1_to_omoikiya|The expectation (下手だろう) comes before と思いきや; 意外に introduces the result.
n1s15|＿1＿ ＿2＿ ★ ＿4＿とは信じがたい。|者が|裁判官|ともあろう|法を破る|B-C-A-D|A|n1_tomo_aroo|N ともあろう者が; the lapse 法を破る follows.
n1s16|＿1＿ ★ ＿3＿ ＿4＿べきだ。|たるもの|国のリーダー|国民の声に|耳を傾ける|B-A-C-D|A|n1_taru_mono|N たるもの opens the sentence; 声に耳を傾ける leads into べきだ.
n1s17|彼は医者に＿1＿ ＿2＿ ★ ＿4＿いる。|毎日|べく|勉強して|なる|D-B-A-C|A|n1_beku|医者になる needs なる next; べく follows it; 勉強している closes it.
n1s18|彼女は＿1＿ ＿2＿ ★ ＿4＿私を見た。|ばかりの|今にも|泣き出さん|顔で|B-C-A-D|A|n1_n_bakari|今にも + nai-stem ん + ばかりの + noun.
n1s19|この店では＿1＿ ＿2＿ ★ ＿4＿。|ならではの|京都|味わえる|料理が|B-A-D-C|D|n1_naradewa|N ならではの describes 料理; 味わえる ends the sentence.
n1s20|＿1＿ ＿2＿ ★ ＿4＿忘れてはいけない。|商売だ|お客様|あっての|ということを|B-C-A-D|A|n1_atte_no|X あっての Y: お客様あっての商売.
n1s21|店が開くと、客は＿1＿ ★ ＿3＿ ＿4＿駆け込んだ。|ばかりに|待ってました|と|売り場へ|B-C-A-D|C|n1_to_bakari_ni|The quote comes first, then とばかりに, then where they ran.
n1s22|誰も＿1＿ ＿2＿ ★ ＿4＿。|一人で|手伝ってくれないなら|やる|までだ|B-A-C-D|C|n1_made_da|誰も needs the negative clause; までだ follows the dictionary form やる.
n1s23|もし＿1＿ ＿2＿ ★ ＿4＿恐ろしい。|考える|あの地震が|だに|起きたらと|B-D-A-C|A|n1_dani|もし ... たら; と考える; だに follows the dictionary form.
n1s24|彼は＿1＿ ＿2＿ ★ ＿4＿ある。|聞かない|きらいが|人の|意見を|C-D-A-B|A|n1_kirai_ga_aru|人の意見を聞かない is the clause; きらいがある closes it.
n1s25|弟は遊んでばかりで、＿1＿ ＿2＿ ★ ＿4＿だ。|始末|大学を|留年|する|B-C-D-A|D|n1_shimatsu_da|大学を留年する is the clause; 始末だ closes it.
```

### S6 ERROR_HUNT
N1 items. Generated for this app on 2026-12-11 and reviewed by a second reader on 2026-12-11 (milestone M7).
```
item_id|wrong_sentence|wrong_part|corrected_part|violated_dimension|explanation|pattern_id
n1e01|彼女は今にも泣き出すんばかりの顔をしていた。|泣き出すんばかり|泣き出さんばかり|connection|んばかり follows the nai-stem: 泣き出さ + んばかり.|n1_n_bakari
n1e02|勝つんがため、彼はどんなつらい練習にも耐えた。|勝つんがため|勝たんがため|connection|んがため follows the nai-stem: 勝た + んがため.|n1_n_ga_tame
n1e03|彼の態度は失礼な極まりない。|失礼な極まりない|失礼極まりない|connection|極まりない follows the na-adjective stem directly, without な.|n1_kiwamarinai
n1e04|彼は周囲の応援をものともせず、最後まで走り抜いた。|周囲の応援|激しい雨|polarity|をものともせず needs a hardship to overcome, and support is not one.|n1_wo_monotomosezu
n1e05|彼女は何事にも真剣に取り組むきらいがある。|何事にも真剣に取り組む|何事も悲観的に考える|polarity|きらいがある is for an unwelcome tendency, not a good habit.|n1_kirai_ga_aru
n1e06|今日は晴れると思いきや、予報通りよく晴れた。|予報通りよく晴れた|午後から大雨になった|main_clause|と思いきや needs a result against the expectation.|n1_to_omoikiya
n1e07|家に着くなり、電話してください。|着くなり|着いたらすぐ|main_clause|なり reports what someone did right after; it cannot lead into a request.|n1_nari
n1e08|駅に着くが早いか、ご連絡します。|着くが早いか|着き次第|main_clause|が早いか reports a past fact; a promise needs 次第.|n1_ga_hayai_ka
n1e09|彼に秘密を話すが最後、町中に知れ渡る。|話すが最後|話したが最後|connection|が最後 follows the ta-form.|n1_ga_saigo
n1e10|親の心配によそに、息子は毎晩遊び歩いている。|心配によそに|心配をよそに|particle|よそに takes を: N をよそに.|n1_wo_yoso_ni
n1e11|事実を即して判断しなければならない。|事実を即して|事実に即して|particle|即して takes に: N に即して.|n1_ni_sokushite
n1e12|被害者の話を聞いて、同情が禁じ得ない。|同情が禁じ得ない|同情を禁じ得ない|particle|禁じ得ない takes を: N を禁じ得ない.|n1_wo_kinjienai
n1e13|一般発売を先駆けて、会員向けの先行販売が行われる。|一般発売を先駆けて|一般発売に先駆けて|particle|先駆けて takes に: N に先駆けて.|n1_ni_sakigakete
n1e14|東京公演に皮切りに、全国ツアーが始まる。|東京公演に皮切りに|東京公演を皮切りに|particle|皮切りに takes を: N を皮切りに.|n1_wo_kawakiri_ni
n1e15|友だちに「明日は遅れるべからずね」と言った。|遅れるべからずね|遅れないでね|formality|べからず is a stiff written prohibition for notices and rules, not for talk with friends.|n1_bekarazu
n1e16|てっきり今日は休みだと思う。|思う|思っていた|tense|てっきり looks back on a belief that turned out wrong, so it needs 思っていた.|n1_tekkiri
n1e17|彼が約束を守るためしがない。|守るためしがない|守ったためしがない|connection|ためしがない follows the ta-form.|n1_tameshi_ga_nai
n1e18|よもや彼が優勝するとは思っていた。|思っていた|思わなかった|polarity|よもや needs a negative: I never imagined.|n1_yomoya
n1e19|一人暮らしを始めた頃は、さぞ寂しかった。|さぞ寂しかった|さぞ寂しかったでしょう|main_clause|さぞ imagines someone else's feelings and needs でしょう or だろう.|n1_sazo
n1e20|皆様のご健康を心より願いやみません。|願いやみません|願ってやみません|connection|てやまない follows the te-form.|n1_te_yamanai
n1e21|この店は二千円で食べる放題だ。|食べる放題|食べ放題|connection|放題 follows the masu-stem: 食べ放題.|n1_houdai
n1e22|好天に相まって、行楽地は大勢の人でにぎわった。|好天に相まって|好天と相まって|particle|相まって takes と: N と相まって.|n1_to_aimatte
n1e23|彼は毎日努力して、ついに優勝する始末だ。|ついに優勝する始末だ|ついに優勝を果たした|polarity|始末だ is for a bad end that a series of events led to.|n1_shimatsu_da
```
### S8 HOMOPHONES_AND_LOOKALIKES
```
reading|word1|meaning1|word2|meaning2|word3|meaning3|example_jp_for_word1|level
いぎ|意義|significance, meaning|異議|objection|威儀|dignified bearing|この研究には大きな意義がある。|N1
かんよう|寛容|tolerant, generous|慣用|customary usage|肝要|essential, vital|他人の失敗に寛容な態度を示す。|N1
きせい|規制|regulation, restriction|帰省|going back to one's hometown|既成|established, ready-made|輸入を規制する。|N1
けいしょう|継承|succession, inheritance|警鐘|warning, alarm bell|敬称|honorific title|伝統を次の世代に継承する。|N1
こうしょう|交渉|negotiation|高尚|refined, lofty|考証|historical investigation|賃上げについて会社と交渉する。|N1
しゅうしゅう|収集|collecting, gathering|収拾|bringing under control|||古い切手を収集する。|N1
せいさく|政策|policy|制作|creating (art, programs)|製作|manufacturing|政府が新しい経済政策を発表した。|N1
たいせい|体制|system, regime|態勢|readiness, posture for action|大勢|general trend, overall outcome|社内の管理体制を見直す。|N1
ついきゅう|追求|pursuing a goal|追究|investigating the truth|追及|pressing someone, holding to account|利益を追求する。|N1
かいてい|改定|revising rules or prices|改訂|revising a text or edition|海底|seabed|運賃が改定された。|N1
しんにゅう|侵入|breaking in, invading|進入|entering (a vehicle into a road)|浸入|seeping in (water)|何者かが事務所に侵入した。|N1
せいけい|生計|livelihood|整形|cosmetic or orthopedic reshaping|成形|molding, forming|アルバイトで生計を立てる。|N1
ふしん|不振|slump, poor performance|不審|suspicious|不信|distrust|業績不振が続いている。|N1
けんとう|検討|consideration, examination|見当|rough guess|健闘|putting up a good fight|その案は前向きに検討します。|N1
じき|時期|period, season|時機|right moment, opportunity|磁気|magnetism|今は桜の時期だ。|N1
そうい|相違|difference|創意|originality|総意|consensus|両者の意見には相違がある。|N1
へいこう|並行|running in parallel|平衡|equilibrium, balance|閉口|being fed up, at a loss|二つの作業を並行して進める。|N1
ようけん|用件|business, matter at hand|要件|requirement, condition|||ご用件をお伺いします。|N1
かじょう|過剰|excess|箇条|item, article (of a list)|||過剰な期待はしないほうがいい。|N1
きょうこう|強行|carrying out by force|強硬|hardline, unyielding|恐慌|panic, financial crisis|反対を押し切って計画を強行した。|N1
けっさい|決裁|approval by a superior|決済|settlement of payment|||部長の決裁を仰ぐ。|N1
さいけつ|採決|vote on a motion|裁決|ruling by an authority|採血|drawing blood|議案を採決する。|N1
せいき|正規|regular, official|生気|vitality|||正規の手続きを踏む。|N1
てきせい|適正|proper, appropriate|適性|aptitude|||適正な価格で販売する。|N1
むじょう|無常|impermanence|無情|heartless|無上|supreme|世の無常を感じる。|N1
ゆうし|融資|loan, financing|有志|volunteers, those willing|雄姿|gallant figure|銀行から融資を受ける。|N1
しょうかい|紹介|introduction|照会|inquiry, reference check|||友人を両親に紹介する。|N1
はんれい|判例|judicial precedent|凡例|explanatory notes in a book|||過去の判例に従って判断する。|N1
いさい|異彩|conspicuous brilliance|委細|details, particulars|||彼の作品は展覧会で異彩を放っていた。|N1
とく|解く|solve, untie|説く|explain, preach|溶く|dissolve, mix into liquid|数学の問題を解く。|N1
つつしむ|慎む|refrain from, be careful with|謹む|do respectfully|||言葉を慎む。|N1
そなえる|備える|prepare for|供える|offer at an altar|||地震に備える。|N1
たえる|耐える|endure|堪える|be worth, be fit for|絶える|die out, cease|痛みに耐える。|N1
いたむ|痛む|hurt, ache|傷む|be damaged, spoil|悼む|mourn|古傷が痛む。|N1
あらわす|表す|express|現す|appear, reveal oneself|著す|write a book|感謝の気持ちを言葉で表す。|N1
おこす|起こす|wake someone, cause|興す|found, revive (an industry)|||朝六時に子どもを起こす。|N1
かける|掛ける|hang|賭ける|bet|懸ける|stake (one's life), put up (a prize)|壁に絵を掛ける。|N1
のぞむ|望む|hope for|臨む|face, attend (an occasion)|||平和を望む。|N1
すすめる|進める|advance, move forward|勧める|urge someone to do|薦める|recommend a person or item|計画を進める。|N1
```
### S8 HOMOPHONES_AND_LOOKALIKES
```
kanji_set|readings|meanings|memory_hook|common_word_each|level
衰哀衷|衰=スイ／おとろ-える,哀=アイ／あわ-れ,衷=チュウ|衰=decline,哀=sorrow,衷=inner heart|衰 has a bar through its middle; 哀 hides a crying mouth 口; 衷 hides 中 inside.|衰退,哀愁,折衷|N1
弊幣|弊=ヘイ,幣=ヘイ|弊=harm,幣=money|弊 ends in two hands 廾; 幣 ends in cloth 巾, once used as money.|弊害,貨幣|N1
微徴懲|微=ビ,徴=チョウ,懲=チョウ／こ-りる|微=tiny,徴=sign,懲=punish|微 has 几 in the middle; 徴 has 王; 懲 is 徴 with a heart 心 below.|微妙,特徴,懲戒|N1
撤徹|撤=テツ,徹=テツ|撤=withdraw,徹=go through|撤 has the hand 扌 pulling back; 徹 has the road 彳 going all the way.|撤回,徹底|N1
偽為|偽=ギ／いつわ-る／にせ,為=イ|偽=false,為=do|A person 亻 beside 為 is doing it falsely.|偽造,行為|N1
遂逐|遂=スイ／と-げる,逐=チク|遂=accomplish,逐=one by one|遂 has 八 above the pig 豕; 逐 has the pig alone.|遂行,逐一|N1
潜替賛|潜=セン／ひそ-む,替=タイ／か-える,賛=サン|潜=hide under,替=replace,賛=approve|Water 氵 to hide under; 日 below to replace; money 貝 below to support.|潜在,交替,賛成|N1
搬般盤|搬=ハン,般=ハン,盤=バン|搬=carry,般=general,盤=base|The hand 扌 carries; 般 alone is general; a dish 皿 below is a base.|運搬,一般,基盤|N1
墜堕|墜=ツイ,堕=ダ|墜=crash down,堕=degenerate|Both end in earth 土; 墜 has the squad 隊 on top, 堕 does not.|墜落,堕落|N1
抱泡砲胞|抱=ホウ／だ-く／かか-える,泡=ホウ／あわ,砲=ホウ,胞=ホウ|抱=embrace,泡=bubble,砲=cannon,胞=cell|Hand 扌 embraces; water 氵 bubbles; stone 石 fires; flesh 月 is a cell.|抱負,気泡,鉄砲,細胞|N1
殊珠|殊=シュ／こと,珠=シュ|殊=special,珠=pearl|殊 has the death radical 歹; 珠 has the jewel 王.|特殊,真珠|N1
稼嫁|稼=カ／かせ-ぐ,嫁=カ／よめ|稼=earn,嫁=bride|Grain 禾 earns money; a woman 女 is the bride.|稼働,花嫁|N1
譲壌嬢醸|譲=ジョウ／ゆず-る,壌=ジョウ,嬢=ジョウ,醸=ジョウ／かも-す|譲=yield,壌=soil,嬢=young lady,醸=brew|Words 言 yield; earth 土 is soil; a woman 女 is a young lady; the sake jar 酉 brews.|譲歩,土壌,令嬢,醸造|N1
粋酔砕|粋=スイ／いき,酔=スイ／よ-う,砕=サイ／くだ-く|粋=pure,酔=get drunk,砕=smash|Rice 米 is pure; the sake jar 酉 gets you drunk; stone 石 smashes.|純粋,麻酔,粉砕|N1
斉剤済|斉=セイ,剤=ザイ,済=サイ／す-む|斉=all together,剤=medicine,済=settle|斉 alone is all together; the knife 刂 cuts medicine; water 氵 settles.|一斉,薬剤,経済|N1
喚換|喚=カン,換=カン／か-える|喚=call out,換=exchange|The mouth 口 calls out; the hand 扌 exchanges.|喚起,交換|N1
概慨|概=ガイ,慨=ガイ|概=outline,慨=deep emotion|Wood 木 gives the outline; the heart 忄 feels.|概要,感慨|N1
謙兼嫌廉|謙=ケン,兼=ケン／か-ねる,嫌=ケン／いや／きら-う,廉=レン|謙=modest,兼=combine,嫌=dislike,廉=cheap|Words 言 are modest; 兼 alone combines; a woman 女 dislikes; under a roof 广 it is cheap.|謙虚,兼任,嫌悪,廉価|N1
締諦|締=テイ／し-める,諦=テイ／あきら-める|締=tighten,諦=give up|Thread 糸 tightens; words 言 give up.|締結,諦念|N1
唆俊峻|唆=サ／そそのか-す,俊=シュン,峻=シュン|唆=suggest,俊=talented,峻=steep|The mouth 口 suggests; a person 亻 is talented; a mountain 山 is steep.|示唆,俊敏,峻別|N1
遭槽曹|遭=ソウ／あ-う,槽=ソウ,曹=ソウ|遭=encounter,槽=tank,曹=official|The road 辶 brings an encounter; wood 木 makes a tank; 曹 alone is an official.|遭遇,水槽,法曹|N1
措錯|措=ソ,錯=サク|措=take measures,錯=confused|The hand 扌 takes measures; metal 金 gets mixed up.|措置,錯覚|N1
緻致|緻=チ,致=チ／いた-す|緻=fine-grained,致=bring about|Thread 糸 makes it fine-grained; 致 alone brings about.|緻密,一致|N1
漸暫斬|漸=ゼン,暫=ザン／しばら-く,斬=ザン／き-る|漸=gradually,暫=for a while,斬=cut|斬 cuts; with water 氵 it goes gradually; with the sun 日 below it lasts a while.|漸進,暫定,斬新|N1
偵貞|偵=テイ,貞=テイ|偵=spy,貞=chaste|A person 亻 beside 貞 is the spy.|探偵,貞淑|N1
循盾|循=ジュン,盾=ジュン／たて|循=circulate,盾=shield|The road 彳 circulates; 盾 alone is the shield.|循環,矛盾|N1
遵尊|遵=ジュン,尊=ソン／とうと-い|遵=obey,尊=respect|The road 辶 under 尊 is following the rules.|遵守,尊重|N1
搭塔|搭=トウ,塔=トウ|搭=load aboard,塔=tower|The hand 扌 loads; earth 土 is built into a tower.|搭載,鉄塔|N1
恒垣|恒=コウ,垣=かき|恒=constant,垣=fence|The heart 忄 stays constant; earth 土 is piled into a fence.|恒例,垣根|N1
```
### S7 VOCAB_WORD_FORMATION
```
affix|position|reading|meaning_en|attaches_to|ex1|ex2|ex3|confusable_affix|distinction|level
被|prefix|ひ|subjected to, on the receiving end|nouns of action|被災地|被保険者|被選挙権|加|被 marks the side an action is done to; 加 marks the side doing it, as in 加害者.|N1
異|prefix|い|different, other|nouns|異文化|異業種|異分野|他|異 stresses that the kind is different; 他 only means another one.|N1
悪|prefix|あく|bad, adverse|nouns|悪影響|悪循環|悪条件|好|悪 is the unfavourable version; 好 is the favourable one.|N1
好|prefix|こう|good, favourable|nouns|好条件|好印象|好景気|悪|好 is the favourable version; 悪 is the unfavourable one.|N1
名|prefix|めい|famous, excellent|nouns|名場面|名選手|名演技|有|名 praises the thing as outstanding.|N1
微|prefix|び|slight, minute|nouns|微調整|微生物|微粒子|小|微 is very small or a very small amount of change.|N1
極|prefix|ごく|extremely, utmost|nouns|極秘|極少数|極上|最|極 pushes a degree to the extreme; 最 ranks something first.|N1
対|prefix|たい|toward, against|nouns|対人関係|対前年比|対日感情|反|対 names what something is directed at; 反 means opposed.|N1
没|prefix|ぼつ|lacking, without|nouns|没個性|没交渉|没趣味|無|没 is formal and means something has sunk away; 無 is plain absence.|N1
逆|prefix|ぎゃく|reverse, opposite|nouns|逆効果|逆輸入|逆方向|反|逆 is the opposite direction or result; 反 is opposition.|N1
要|prefix|よう|requiring|verbal nouns|要注意|要確認|要予約|再|要 means it must be done; 再 means do it again.|N1
薄|prefix|うす|slightly, thin|nouns|薄味|薄紫|薄化粧|微|薄 is light in colour, taste or layer.|N1
生|prefix|なま|raw, live, half-done|nouns|生放送|生返事|生ビール|素|生 is unprocessed or live; 素 is bare.|N1
素|prefix|す|bare, plain|body parts and nouns|素顔|素足|素手|生|素 is with nothing added or worn.|N1
来|prefix|らい|next, coming|time nouns|来年度|来学期|来シーズン|翌|来 counts from now; 翌 counts from another day in the story.|N1
某|prefix|ぼう|a certain, unnamed|nouns|某企業|某所|某国|各|某 hides the name on purpose.|N1
本|prefix|ほん|this, the present|nouns|本日|本件|本社|当|本 is formal for this one here; 当 means the one concerned.|N1
〜観|suffix|かん|view, outlook|nouns|価値観|人生観|世界観|〜感|観 is a way of seeing; 感 is a feeling.|N1
〜視|suffix|し|regard as|nouns|問題視|重要視|疑問視|〜化|視 is how people see it; 化 is what it becomes.|N1
〜源|suffix|げん|source|nouns|情報源|収入源|栄養源|〜元|源 is where something flows from.|N1
〜網|suffix|もう|network|nouns|交通網|情報網|通信網|〜界|網 is a net of connections.|N1
〜難|suffix|なん|difficulty, shortage|nouns|就職難|住宅難|経営難|〜不足|難 is the hardship of getting or keeping something.|N1
〜漬け|suffix|づけ|steeped in, soaked in|nouns|塩漬け|薬漬け|一夜漬け|〜だらけ|漬け is soaked through, often too much.|N1
〜並み|suffix|なみ|on par with, average|nouns|平年並み|世間並み|プロ並み|〜風|並み is the same level as.|N1
〜柄|suffix|がら|nature, character|nouns|職業柄|土地柄|人柄|〜風|柄 is the character that comes from it.|N1
〜筋|suffix|すじ|source, quarter|nouns of groups|消息筋|関係筋|政府筋|〜源|筋 is the people a report comes from.|N1
〜沙汰|suffix|ざた|matter, affair|nouns|警察沙汰|裁判沙汰|表沙汰|〜騒ぎ|沙汰 is an affair that reaches the police, courts or public.|N1
〜絡み|suffix|がらみ|related to, around|nouns and ages|選挙絡み|金絡み|五十絡み|〜関連|絡み is entangled with, or about that age.|N1
〜込み|suffix|こみ|included|nouns of costs|税込み|送料込み|手数料込み|〜抜き|込み includes it; 抜き leaves it out.|N1
〜抜き|suffix|ぬき|without, leaving out|nouns|朝食抜き|冗談抜き|わさび抜き|〜込み|抜き leaves it out; 込み includes it.|N1
〜早々|suffix|そうそう|right after the start|nouns of starts|開店早々|入社早々|新年早々|〜明け|早々 is just after something begins.|N1
〜論|suffix|ろん|theory, argument|nouns|進化論|精神論|一般論|〜観|論 is a reasoned position; 観 is an outlook.|N1
〜層|suffix|そう|stratum, group|nouns of people|若年層|富裕層|高齢層|〜派|層 groups people by a trait; 派 by an opinion.|N1
〜派|suffix|は／ぱ|faction, side|nouns|反対派|慎重派|多数派|〜層|派 groups people by an opinion; 層 by a trait.|N1
```

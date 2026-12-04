# lemonade — Integrated development history

## E01
Source: https://github.com/hslcrb/lemonade-skills/commit/f21981468153eb3e5346171634aca0a15406587a
### ko
#### 단일 진입점으로 통합
2026-11-26 독립 저장소 공개 커밋은 README만 있던 초기 트리에 SKILL.md, references, library, scripts, evals, sources와 라이선스를 추가했다. 별도 publish-import 브랜치에는 원본 ZIP이 먼저 올라왔으며, 두 이력은 초기 커밋에서 갈라진다.
설계 판단은 많은 스타일을 무조건 적용하는 대신 사용자 요구와 기존 브랜드, 접근성 및 실제 과업에 맞는 규칙을 선택하는 것이다. 초기 외부 자료의 모든 상세 변경과 개발자의 개인 기여는 아직 전수 확인하지 않았다.
### en
#### Consolidation into one entrypoint
On 2026-11-26 the standalone publication commit added SKILL.md, references, library, scripts, evals, sources and licensing to the initial README-only tree. The separate publish-import branch first received the original ZIP; both histories diverge from the initial commit.
The design principle is to select rules according to user needs, existing branding, accessibility and the actual task rather than impose every style. Detailed changes to imported material and individual authorship have not yet been exhaustively reviewed.
### ja
#### 単一の入口への統合
2026-11-26 の独立リポジトリ公開コミットは、README のみの初期ツリーに SKILL.md、references、library、scripts、evals、sources とライセンスを追加した。別の publish-import ブランチには先に原本 ZIP が追加され、両履歴は初期コミットから分岐している。
設計方針は、すべてのスタイルを強制せず、利用者の要件、既存ブランド、アクセシビリティ、実際の課題に応じてルールを選ぶことである。取り込んだ資料の詳細な変更と個人の寄与はまだ網羅的に確認していない。

## E02
Source: https://github.com/hslcrb/lemonade-skills/blob/671ff3254c946af63a6b71fc685683b7d91d9134/SKILL.md
### ko
#### 설계와 구현의 연결
현행 스킬은 콘텐츠 및 목적 파악, 원본 이미지 영역 검사, 레퍼런스 선택, 구현, 실제 상태 검증, 증거 보존 순으로 웹 작업을 안내한다. 소규모 수정이나 네이티브·이미지 작업은 관련 경로만 사용한다.
코드 계약은 4칸 들여쓰기, 의미에 맞는 HTML, 안정적인 링크 대상과 접근 가능한 기본 동작을 강조한다. 이는 시각적 스타일을 강제하지 않는다. 평가 JSON은 시험 입력과 기대 조건이지 이번 실행의 통과 기록이 아니다.
### en
#### Connecting design and implementation
The current skill guides web work through content and task analysis, original-image region inspection, reference selection, implementation, actual state verification and evidence retention. Small edits or native and image tasks use only the relevant path.
The code contract emphasizes 4-space indentation, semantic HTML, stable link targets and accessible native behavior. It does not mandate a visual style. Evaluation JSON specifies test inputs and expectations, not passing results from this run.
### ja
#### 設計と実装の接続
現行スキルは、内容と課題の把握、原画像の領域確認、参照資料の選択、実装、実際の状態検証、証拠保存の順にウェブ作業を導く。小規模な修正やネイティブ・画像作業では該当する経路のみを使う。
コード規約は 4 スペースの字下げ、意味的な HTML、安定したリンク先、アクセシブルな標準動作を重視する。視覚スタイルを強制するものではない。評価 JSON は入力と期待条件であり、今回の合格記録ではない。

## E03
Source: https://github.com/hslcrb/lemonade-skills/commit/ebdbd35e2818a56d491375073ed7953d5e49991e
### ko
#### 성공 예시를 반면교사로 재분류
2026-11-26 Tide Press HTML이 예제로 추가되었지만 2026-11-27 커밋은 기존 HTML을 내용 변경 없이 anti-patterns로 이동하고 README와 tells.md에서 피해야 할 사례로 재분류했다.
이 변화는 산출물을 보존하면서 추천 여부를 교정하는 접근이다. 어떤 사용자 조사나 브라우저 결함이 판단의 원인이었는지는 커밋만으로 확정할 수 없으며 이번에 원본 화면을 재현하지 않았다.
### en
#### Reclassifying a showcase as a counterexample
On 2026-11-26 Tide Press HTML was added as an example; the 2026-11-27 commit moved it unchanged into anti-patterns and reclassified it in README and tells.md as an example to avoid.
This preserves the artifact while correcting its recommendation status. The commit alone does not establish which user study or browser defect motivated the decision; the original screen was not reproduced in this run.
### ja
#### 作例を反面教師へ再分類
2026-11-26 に Tide Press の HTML が作例として追加されたが、2026-11-27 のコミットでは内容を変えずに anti-patterns へ移動し、README と tells.md で避けるべき例に再分類した。
成果物を保存しながら推奨の判断を修正する手法である。どの利用者調査やブラウザ上の不具合が判断の原因だったかはコミットだけでは確定できず、今回も元の画面は再現していない。

## E04
Source: https://github.com/hslcrb/lemonade-skills/commit/671ff3254c946af63a6b71fc685683b7d91d9134
### ko
#### 지침 언어와 결과 언어를 분리
2026-11-27 최신 원본 커밋은 영어 지침을 유지하되 한국어 사이트의 카피, 탐색, 컨트롤, 접근성 텍스트와 문서 lang을 한국어에 맞추고 실제 글꼴을 확인하라고 명확히 했다. 기존 한국어 HTML 원본은 보존했다.
이로써 스킬 배포용 언어와 사용자 산출물의 언어를 구별했다. 아래 개발기 역시 원본의 표현을 바꾸지 않고 한국어, 영어, 일본어의 동일 근거를 제공한다.
### en
#### Separating instruction and deliverable languages
The latest original commit on 2026-11-27 clarified that English instructions do not restrict output: Korean sites should have Korean copy, navigation, controls, accessibility text and document lang, with actual typography checked. It preserved the original Korean HTML.
This separates the skill's distribution language from the user's deliverable language. This history likewise provides the same evidence in Korean, English and Japanese without changing the original artifact.
### ja
#### 指示言語と成果物の言語を分離
2026-11-27 の最新原本コミットは、英語の指示が出力言語を制限しないことを明確化し、韓国語サイトの文言、ナビゲーション、操作、アクセシビリティ文言、文書の lang を韓国語に合わせ、実際の書体を確認するよう定めた。元の韓国語 HTML は保存した。
スキルの配布言語と利用者の成果物の言語を分離したものである。この開発記録も原本を改変せず、韓国語、英語、日本語で同じ根拠を示す。

## E05
Source: https://github.com/hslcrb/lemonade-skills/blob/671ff3254c946af63a6b71fc685683b7d91d9134/library/reference-cases.json
### ko
#### 적용 기록과 검증의 한계
ONSIL 기록은 2026-10-14 레퍼런스 검사 폭 1440, 768, 390 및 브라우저 검사 63건 PASS를 보고한다. 이미지 높이, 중간 폭 본문 16px, 필터·예약 상태·포커스 복원 등의 교정이 문서에 남아 있다.
이는 과거 기록이다. 초기 실패 캡처가 없고 필터 기대값을 DOM에서 가져온 검사 한계가 있다. 이번 스냅샷에는 ONSIL 예제 디렉터리가 없으므로 재실행하지 않았고 운영 접근성, 실제 예약·결제나 전환율은 확인하지 않았다.
### en
#### Application evidence and verification limits
The ONSIL record reports reference inspection at widths 1440, 768, 390 and 63 browser checks marked PASS on 2026-10-14. It documents corrections to image height, 16px body text at intermediate widths, filter and booking states, and focus restoration.
These are historical records. Initial failure captures are absent and the filter test derives expected values from the DOM. The ONSIL example directory is absent from this snapshot, so it was not rerun; production accessibility, actual booking or payments and conversion were not verified.
### ja
#### 適用記録と検証の限界
ONSIL の記録は 2026-10-14 に幅 1440、768、390 の参照検査とブラウザ検査 63 件の PASS を報告している。画像の高さ、中間幅の本文 16px、フィルターや予約状態、フォーカス復帰の修正が記録されている。
これは過去の記録である。初期失敗のキャプチャがなく、フィルター検査の期待値が DOM に由来するという限界がある。このスナップショットには ONSIL の例示ディレクトリがないため再実行せず、本番のアクセシビリティ、実際の予約・決済や転換率は確認していない。

## E06
Source: https://github.com/hslcrb/lemonade-skills/blob/671ff3254c946af63a6b71fc685683b7d91d9134/NOTICE.md
### ko
#### 출처, 권리, 기여의 경계
NOTICE는 Leonxlnx/taste-skill의 MIT 파생물임을 명시하고 저작권을 유지한다. 외부 애니메이션·UI·셰이더 자료와 원래 lemonade 스킬 및 limsflex 자료를 보존한다. Outfit 워드마크는 OFL 1.1을 따른다.
limsflex에는 별도 라이선스가 제공되지 않았다고 명시되어 있어 MIT로 재허가했다고 볼 수 없다. 원본 보존과 로컬 통합은 upstream PR 기여와 다르다. upstream에 제출하거나 병합된 변경은 이번에 입증되지 않았으며 개별 자산의 권리는 별도 확인 대상이다.
### en
#### Provenance, rights and contribution boundaries
NOTICE identifies this as a derivative of Leonxlnx/taste-skill under MIT and retains the copyright. External animation, UI and shader resources, earlier lemonade skills and limsflex material are preserved. The Outfit wordmark follows OFL 1.1.
It states that no separate license was supplied for limsflex, so MIT relicensing cannot be inferred. Preserving and integrating local sources differs from upstream PR contribution. Changes submitted to or merged upstream were not established in this run; individual asset rights require separate review.
### ja
#### 出典、権利、寄与の境界
NOTICE は Leonxlnx/taste-skill の MIT 派生物であると明記し、著作権表示を維持する。外部のアニメーション、UI、シェーダー資料、旧 lemonade スキル、limsflex 資料を保存している。Outfit のワードマークは OFL 1.1 に従う。
limsflex に別のライセンスが付属していなかったと明記されており、MIT で再許諾されたとは判断できない。原本の保存とローカル統合は upstream PR の寄与とは異なる。upstream への提出・マージは今回立証しておらず、個別資産の権利は別途確認が必要である。

## E07
Source: https://github.com/hslcrb/lemonade-skills/blob/671ff3254c946af63a6b71fc685683b7d91d9134/references/source-library.md
### ko
#### 원본 보존과 재현
원본 문서는 최초 2,069개 파일과 별도 limsflex 9개 파일, 총 54개 가이드를 기록한다. 원본 경로·SHA-256 매니페스트와 ZIP 및 읽기 전용 소스 트리를 구분하며 실행 경로는 현행 SKILL.md로 유지한다.
이 수량은 문서의 기록이다. 이번 조사에서 원본 ZIP의 모든 바이트와 전체 파일의 의미를 독립 재검증하지 않았다. 이 개발기는 부분 조사 초안이며 전체 역사 검토와 실제 스킬 평가를 대신하지 않는다.
### en
#### Preservation and reproducibility
The source guide records an initial 2,069 files and a separate 9-file limsflex import, totaling 54 guides. It distinguishes original paths, SHA-256 manifests, ZIP archives and readable source trees while retaining the current SKILL.md as the entrypoint.
These counts are documented records. This investigation did not independently verify every ZIP byte or the meaning of every file. This history is a partial investigation draft, not a substitute for full history review or actual skill evaluations.
### ja
#### 原本保存と再現性
原本ガイドは初期の 2,069 ファイルと別途取り込んだ limsflex の 9 ファイル、合計 54 ガイドを記録する。元のパス、SHA-256 マニフェスト、ZIP、閲覧可能なソースツリーを区別し、現行 SKILL.md を入口として維持する。
これらの数量は文書上の記録である。今回の調査では ZIP の全バイトや全ファイルの意味を独立して再検証していない。この開発記録は部分調査の草稿であり、全履歴の確認や実際のスキル評価を代替しない。

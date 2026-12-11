# Go Solo for iPhone and Android

The website is the house. This app is the easiest door back into it.

It is a calm companion for people who already belong to Go Solo. It helps a member read, reflect, take part, connect, act, and come back later. It is the same community as [gosolo.co.network](https://gosolo.co.network): the same accounts, the same writing, the same permissions, the same moderation.

Store name: **Go Solo**  
Bundle identifier, iOS and Android: `community.gosolo.app`  
App version in this build: `1.0.0`  
URL scheme: `gosolo://`

This note describes the app as it is built. It does not describe a future product.

## What this app is not

It is not a social network, a feed, a Reddit clone, a Discord clone, a messaging platform, or an engagement machine.

It does not add a second database, a mobile-only account, or mobile-only content. The phone never opens SQL. It does not ship with a third-party analytics or crash SDK.

It does not claim end-to-end encryption, anonymous communication, or encrypted private conversations. Messages are private to the two people in them, and to the house that stores them, the same way the website stores them.

It does not send phone alerts. The tables for a later alert sender exist. This build does not ask for notification permission and does not register the phone.

Current build: no push notifications. No application-icon badge count.

## The six ways to take part

The app supports the participation that already exists on the website. It does not invent a seventh.

| Room | What a member can do |
| --- | --- |
| Seeds | Plant a seed, update it, ask for support, offer support |
| Campfire | Post, reply, ask a question, share a thought |
| Out There | Add a photo, tell a story, say what happened |
| Reading Room | Read an article, save it on this phone, and move into a discussion |
| Waypoints | Follow a discussion, join it, and find the Reading Room piece a steward linked |
| Conversations | Start one, receive one, continue it, keep a draft, close it |

Success is a real step: an article read, a discussion joined, a seed planted, a conversation started, support received, a story shared, a return later. The app is not tuned for time spent, daily active users, or session count.

The app does not send guilt or urgency. There is no “you haven’t posted lately,” no “people miss you,” no “come back now,” and no “you’re missing activity.”

## Platforms

One TypeScript codebase, React Native, Expo SDK 58, Expo Router. iPhone, iPad, and Android share every screen. iOS declares tablet support. The interface is portrait and light.

| | iOS | Android |
| --- | --- | --- |
| Package | `community.gosolo.app` | `community.gosolo.app` |
| Secure token storage | Keychain, through `expo-secure-store` | Keystore, through `expo-secure-store` |
| Camera and library | Asked only when the member chooses a picture | Same |
| Native projects | Not in the repository. EAS builds them. | Not in the repository. EAS builds them. |

The web build is a way to walk the rooms in a browser. On the web, the sign-in token sits in session storage and is dropped when the tab closes. A browser preview is not an App Store build, and a preview with no house address is not the live community.

Type: Fraunces for titles, Outfit for body text. The paper is `#f7f5f2`. Cards are warm white, sage, clay, gold, and mist. There are no like counts, no streaks, and no badges that ask someone to come back.

## How the phone reaches the house

```
iPhone or Android
        |
        |  HTTPS JSON only
        v
/api/v1  on the existing PHP site
        |
        v
the same MySQL database the website already uses
```

The live site is custom PHP. WordPress, BuddyPress, Node, and Supabase are not that house. A historical Supabase SQL file lives in the repository and must not be run on the PHP database.

Until `host/app/api.php`, `host/app/bootstrap.php`, and `host/sql/update-api.sql` are on the host, `https://gosolo.co.network/api/v1` still answers with the website’s HTML 404. Leave `EXPO_PUBLIC_API_URL` blank until that upload is done. The app then runs a labeled on-device preview. That preview keeps a practice account in the browser or on the phone. It is not the community.

After the doorway is uploaded:

```
EXPO_PUBLIC_API_URL=https://gosolo.co.network
EXPO_PUBLIC_SITE_URL=https://gosolo.co.network
```

The phone sends the access token as `Authorization: Bearer` and again as `X-Go-Solo-Authorization`, because some shared hosts drop the first header.

A signed-out `GET /api/v1` returns a public shell. `GET /api/v1/version` says `"house": "php"`.

## Arrival

Someone who is not signed in sees the welcome: the same invitation as the house, plus Join, Sign in, About, the Reading Room, Waypoints, policies, and contact.

Join asks for a name, an email, and a password. One membership covers the website and the apps. There is no separate mobile account.

The first arrival is seven short steps: welcome, what season this is, how they hope to connect, an optional waypoint, an optional seed, who may start a conversation, and a last screen that offers Campfire, the garden, or the Reading Room. Waypoint and seed can be skipped.

After that, the app opens on the Reading Room.

Sign-in uses the existing password hash on the website. A wrong password is counted. Eight failures for one email in fifteen minutes is enough. Password reset sends the website’s existing letter. In the on-device preview, no letter is sent, and the preview says so. The preview also marks a new email confirmed. The live house does not.

## Navigation

The bottom bar has six rooms, in this order:

1. Reading
2. Home
3. Campfire
4. Waypoints
5. Conversations
6. Garden

Out There and Seeds are not extra tabs. They stay one step away: from Home, from the end of an article, from a garden, and from their own screens. A seventh tab would turn the bar into a directory.

## Reading Room

This is the front door.

Categories are the primary list. Articles sit under their category. The room says it is a practical library, not a news feed.

An article can be saved on this phone. That save is a list of article addresses already published by the house. It is not a second library, and the screen says “Saved on this phone.”

At the end of an article the question is: **What did this bring up for you?**

A reading note follows one rule. It is saved on this phone. When the house can keep it, that same note is kept with the account, and the screen says it is saved with the account. When the house cannot, it stays on the phone, and the screen says so. It is not posted to the Campfire. There is not a second kind of reading note.

Three ways onward, and no others:

- **Visit Campfire**, carrying the article into a post the member writes themselves
- **See Waypoint Discussions**, only when a steward has linked that article to a waypoint
- **Plant a Seed**

There is no like, no thumbs up, and no thumbs down. The app does not invent a waypoint from a category or a keyword.

## Home

Home answers one question: **What is happening in my life here?**

It is a finite screen. It does not scroll through other people’s lives.

| Card | What it holds |
| --- | --- |
| Growing | The seed that is active, if there is one |
| Current Seed | That seed, or a plain “nothing is planted,” with one link |
| Current Waypoint | The chair they most recently took |
| Recent Campfire activity | One update. A reply uses the person’s name: “Oliver replied around the Campfire.” |
| One Reading Room article | A single piece, not a list |
| Conversation updates | A waiting request or a new letter, plus a link to Conversations and a link to Notes |
| One suggested next step | Plant a seed, take a chair, or tell a story. One of these. |

## Campfire

Light, everyday conversation. Not a scoreboard.

A member can share a post and reply. A post or a reply can include one photo. The photo is chosen or taken only after they ask, described in their words, and sent to the house as a file. The phone path is never stored.

Named reactions are not on the screen. The live house does not keep them.

A welcome post can be pinned by a steward and hidden for now by a member. Hiding it does not delete it.

## Waypoints

A waypoint is a chair a member can come back to. The list is the house’s list. Joining and leaving use the same membership table as the website.

Inside a waypoint, discussion belongs to people who sit there. A member can read what is open to them and take part when the house says they may.

Related Reading Room pieces appear only from a steward’s link.

Sitting in the same waypoint is not, by itself, a reason to start a private conversation. Taking part in the same discussion may create a shared context. Simply sitting in the chair does not.

## Out There

Lived experience, told plainly. A member can write a story, add a photo, edit their own story, and reply. Ideas for a first step stay marked as ideas.

Out There is linked from the garden and from Home’s single next step when a story is the useful next act. It is not a feed of everyone.

## Seeds

Practical participation.

The catalog is the house’s catalog, grouped by category. A member can plant one, set a goal, mark it growing, resting, or grown, and add a reflection. Someone else can offer support when the seed is open to support. A resting or completed seed does not take new support.

Support offered and support needed also live on the garden, as the help a member is glad to give and the help they are asking for.

Seeds do not take photos. A support note opens a conversation through the house’s existing rules. The note that arrives for the other person names them when the house may: “Sara offered support for your Seed.” With no usable name it says “Support was offered for your Seed.” It does not include the seed’s title or the letter.

Skill swaps and SAME introductions are the website’s other practical rooms. They are in the app. They are not new participation loops. A SAME introduction does not open a conversation until both people consent.

## Conversations

Conversations are correspondence, not chat.

They are visible in the bottom bar and on every garden. On someone else’s garden the order is:

1. Name
2. Introduction
3. Current Waypoint
4. **Start a conversation**
5. Then the rest of the garden

The action is not buried.

### Purpose

A conversation is how two members stay in correspondence when there is a reason: support for a seed, a friendship that is already real, an introduction both people accepted, or a shared interest the house can see. The letter is the form. It is not a chat thread, a networking inbox, a dating exchange, or a social media message.

### Discovery

A member finds another person, and a reason to write, through the rooms that already exist.

- A visible garden. **Start a conversation** sits under the name, the introduction, and the current waypoint.
- A waypoint, when that member has chosen to show they sit there.
- A seed that is open to support.
- A Campfire post or reply the two people already share.
- An Out There story or reply the two people already share.
- A SAME introduction, after both people have consented.
- A skill connection the house already holds.

What another member can see follows that person’s own settings: whether waypoints are visible, whether location is visible, and who may start a conversation. Taking space, or a block, closes the path.

### Starting a conversation

Visible members may be contacted according to their communication preference. The house applies that preference. The three choices, and what counts as a shared context, are the ones under Who may be written to. The phone does not add a second rule.

A letter can begin from a garden, from a member card, or from a place where the two people already share a real context. The garden has the action, in this order: name, introduction, current waypoint, **Start a conversation**, then the rest of the garden. On a Campfire card, an Out There card, a waypoint, or a seed, the name opens that garden, and offering support opens a conversation through the house. Those cards do not yet carry their own Start a conversation control.

A member does not need a hidden address, a steward’s tool, or knowledge of the backend. The path is on the screen.

### Lifecycle

A conversation is New, Open, or Closed. The screen always says which. New is shown as **Waiting**. A member sees Waiting, Open, or Closed.

**Waiting.** The request exists, and the first letter exists. The other person may Accept, Decline, or say Not at this time. The reply box is not on the screen. A reply does not accept the request. Accept is the only way a conversation becomes Open.

Decline and Not at this time both refuse the request. Both move it to Closed. The reply box stays hidden. The first letter stays readable. The difference is the sentence. Decline is a clear no. Not at this time is a softer no. The state is the same.

**Open.** The request has been accepted. The reply box is here, and the conversation can continue. Keep in touch, Take a little space, Mute, and Close are actions. They are not states. Keep in touch and Take a little space leave the conversation Open. Mute leaves it Open and quiets the notes. Close moves it to Closed.

**Closed.** The conversation is finished. The history stays visible. The messages stay readable. The reply controls disappear. The conversation stays part of the shared history. A refused request and a finished correspondence are both Closed. The sentences differ. The state does not.

### The composer

A new letter has a subject and a message. The screen offers Send the request, Save draft, and Delete draft. That send creates a New request. It does not open the conversation.

An Open conversation offers Send, Save draft, and Delete draft. Leaving the screen is the back control. There is no second Cancel button. A New or Closed conversation does not offer Send.

The subject, the placeholder, the validation line, the size of the writing area, and the formatting are the ones in The letter and Drafts below. One sentence and several paragraphs are both ordinary. Neither is the preferred length.

### Read state

Opening a conversation marks that member’s notes that point at it as read. The mark lasts through a refresh and through signing out and back in. It does not tell the other person the letter was seen. There is no read receipt, no typing indicator, and no online status.

Mark read, on the notes screen, marks the notes listed there. Opening one conversation does not mark a note that points somewhere else.

### The letter

The subject starts empty. It is not filled with “Hello” or “Hi,” or with any other greeting. The placeholder is **What would you like to talk about?** The subject is required. Without it, the app says **Please add a short subject.** The subject exists to communicate purpose.

The writing area is tall enough for a few words or several paragraphs, about 220 points on a phone. A short note is enough. The size is there so length is not a constraint.

Formatting that the house already understands: bold, italic, a line that starts a list, a line that starts a quote, and a plain link.

Not supported, and not offered on the screen: photos, attachments, GIFs, video, and audio.

### Who may be written to

The house decides. The choices are the website’s choices:

- Anyone may start a conversation
- Only through a shared context
- No private conversations at this time

A shared context is something real both people already share: a growing seed open to support, a help request, a skill, a campfire post or a story both wrote on, or a discussion both took part in. Sharing a waypoint is not enough. Sitting in the same chair does not create a context. Writing in the same discussion may. A block overrides every preference. Taking space closes new contact without calling it permanent.

The subject the member writes is stored in the conversation’s existing label. The house still records why the conversation was allowed.

### Drafts

Save draft, edit it by changing the letter, delete draft.

A draft stays on the phone. It does not notify the other person. It does not open or continue the conversation. Sending is a separate act. A successful send clears the draft.

### After it exists

The other person can accept, decline, or say not at this time. On an open conversation a member can keep in touch, take a little space, mute, or close. Those are actions. Either person can report it or block. The screen says Waiting, Open, or Closed.

A new request tells the other person, by name when the house has one: “Oliver would like to start a conversation.” A later letter says “Oliver wrote in a conversation,” or, with no usable name, “You have a new conversation.” The letter itself is not in that sentence.

## Conversation culture

Continuation, a pause, and a close are all accepted. A member may continue, decline, or close without guilt.

On a Waiting request the buttons are Accept, Decline, and Not at this time. Decline and Not at this time both close the request. They send different sentences. On an Open conversation the actions are Keep in touch, Take a little space, Mute, and Close. The words below are the ones those moments should show.

To the person declining:

Thank you for responding. Sometimes timing, energy, or circumstances don't align. That doesn't make anyone lesser.

To the person who reached out:

Thank you for being willing to reach out. Not every door opens. The courage to knock still matters.

To the person closing:

Some conversations continue. Some become occasional check-ins. Some come to a natural close. All of those outcomes are part of being human.

To the other person, when it has closed:

This conversation has come to a close. Some conversations continue, and some do not. Both are part of being human.

Closing is not deletion. The history remains. The messages stay readable. The reply controls disappear. Both people can see that it is closed. A closed conversation remains part of the shared history.

## Gardens

A garden helps someone understand a person. It is not a demographic sort.

Shown, in this order: name, introduction, current waypoint, the conversation action, current seeds, support needed, support offered, support preferences, recent stories. Location, when the member has chosen to show it, sits lower. So does the date they joined.

Age, gender, and family status are not fields. A member may mention them in the introduction if they wish. The app does not ask for them and does not put them first.

Email is not shown on someone else’s garden. Hidden writing stays with the author or a steward. Another person’s garden shows only what the house already considers visible.

“My Garden” is the member’s own life here, with links to Notes, Out There, editing the garden, Account, and Communication.

## How members find one another

Discovery is shared participation. It is not a social network.

A member becomes visible through a garden they have left open, a waypoint they both sit, a seed they both tend, a shared interest, a support need, or a support offer. The profile settings in the next section decide what of that can be seen.

The app does not add followers, following, friend requests, popularity rankings, member scores, suggested friends, online indicators, or a social graph.

That place is called **People Walking Similar Paths**. It is a section inside Garden and inside a waypoint. It is not a tab, and it is not a directory of every member.

On Garden it lists people who already share a chair or a seed with the member looking. On a waypoint it lists people sitting in that chair who have chosen to show it. A member who has chosen to be visible can be found through that shared participation: a visible garden, a shared waypoint, a shared seed, support offered, support needed. It is for understanding who is already nearby. It is not a network.

## Profile visibility

There is no separate public ranking, and no new switch beyond the choices the house already stores.

Visible to members and open to conversation are separate settings.

Visible to members means the garden can be opened, and the parts that member chose to show are shown. Waypoints can be visible or hidden. Location can be visible or hidden. It does not mean anyone may write.

Open to conversation is the communication preference: anyone, only through a shared context, or no private conversations at this time. A member may be visible and still not accepting private conversations. The garden still opens. Start a conversation is not offered. The screen says a private conversation is not available right now. A visible profile is not permission to write.

Private means the details they hid stay hidden. Choosing “No private conversations at this time,” hiding waypoints, or hiding location are those choices. Taking space closes new contact for a while. Hiding a garden does not stop the member from reading, reflecting, sitting, planting, or speaking.

Participation does not depend on being discoverable. A member can still read, reflect, sit at a waypoint, plant a seed, speak at the Campfire, and tell a story.

## Notes

The screen is titled **The things the house wants you to see.**

If there is nothing, it says **No notes have been left yet.**

A note uses the person’s name. That is the ordinary case.

Good: “Oliver replied around the Campfire.”  
Good: “Sara offered support for your Seed.”  
Good: “Oliver would like to start a conversation.”

A generic line is used only when privacy or a missing name genuinely prevents the real one. Then the note still says what happened: “A reply is waiting around the Campfire.” “Support was offered for your Seed.” “A new conversation request is waiting.”

Not used: “A member replied around the Campfire.”  
Not used: “A member replied.”  
Not used: “Someone responded.”  
Not used: “A member offered support.”  
Not used: “Someone offered support.”  
Never used: the body of a letter, the title of a seed, or a sensitive detail from someone’s life. “I saw your divorce Seed…” is not a note this app will send.

A note answers who, and what happened, without another tap.

A note is marked read when the member chooses Mark read, or when the member opens the item that note points at. Both count. They are the same mark.

Open a Campfire discussion, and the note for that discussion is read. Open a conversation, and the note for that conversation is read. Open the seed support, and the note for that support is read. A note that points somewhere else stays unread. Mark read, on the notes screen, marks the notes listed there.

On this phone, a member can choose which rooms may leave a note: Conversations, Campfire, Waypoints, Seeds, Out There, and Community Notes. Those six switches stay on the device. They do not invent new columns in the database. The house still has its own mute for notices.

Phone alerts are not sent. The lock screen therefore does not show a letter or a seed, because the app does not put one there. If a later build sends an alert, the sentence must stay the short one above.

The question on this screen is: what does the house want me to see?

A note may be any of these: support for a Seed, a Campfire reply, waypoint activity, an Out There reply, a conversation request, a new letter, a response to an introduction, a community note, or a Reading Room update. “Marge responded to your story.” is the same kind of sentence as the Campfire and Seed examples above.

## Optional alerts

Current build:

No push notifications.  
No application-icon badge count.

The table for a later sender is already on the doorway. This build does not ask for notification permission, does not register the phone, and does not call that table.

Future build:

Optional push notifications.  
Optional icon badge count.

Both are controlled by the member. A member turns on only the rooms they want: Conversations, Campfire replies, Waypoint activity, Seed support, Out There responses, and Community Notes. A room left off does not alert and does not add to the count.

A count, if one is ever shown, means there is life in the house. It does not mean anyone is falling behind.

A lock-screen line never includes the letter, a seed description, a support request, or a sensitive personal detail. The line uses the person’s name, the same way a note does: “Oliver replied around the Campfire.” “Sara offered support for your Seed.” A generic line is only for the case where the name cannot be shown: “A new conversation is waiting.” “Support was offered for your Seed.” The full letter, and the details of a support request, are not an alert.

The app does not send “People miss you,” “Come back now,” “You’re missing activity,” “You are missing activity,” or “You haven’t posted.” There is no guilt in an alert.

## Activity awareness

Current build: no application-icon badge count.

Future build: an optional icon badge count, turned on by the member, and only for the rooms that member has left on.

The count is a quiet signal that new things have happened. It answers “there is life in the house.” It does not answer “you are behind.” It does not introduce urgency.

The count may come from a new conversation request, a new letter, a Campfire reply, waypoint activity, seed support, an Out There reply, or a community note. A room the member has turned off does not add to the count.

## Photos

A photo belongs on a Campfire post, a reply, an Out There story, or a garden portrait. The member taps Choose a photo or Take a photo. The library picker does not ask for the whole library first. The camera is requested only when they tap Take a photo.

The file is uploaded to `POST /api/v1/media`. The house checks the member, their standing, the size, and the image itself. It keeps JPEG, PNG, WebP, and GIF, writes its own filename, and refuses a path that tries to leave the upload folder. The original phone path (`file://`, `content://`, `ph://`) is rejected and is never written into SQL.

The member can preview, replace, describe, and remove the picture, and can retry if the upload fails. Conversations, seeds, and skill notes cannot carry a picture.

## Account, safety, and security

Reasonably secure. Not military-grade. Not performative.

| Practice | How this app does it |
| --- | --- |
| HTTPS only | The live doorway is `https://gosolo.co.network`. The app does not call the database. |
| Session expiration | Access token: 15 minutes. Refresh token: 30 days, rotated on use. A reused refresh token revokes that family. |
| Secure tokens | Only a hash of the token is stored in `api_tokens`. The phone keeps the token in the Keychain or Keystore. |
| Prepared SQL | The doorway uses the website’s prepared statements. |
| Server-side permissions | Contact, blocks, chairs, hidden writing, and steward actions are decided in PHP, not in the app. |
| Photo validation | Size, image type, and a server filename. See Photos. |
| CSRF | Website forms keep the house’s CSRF check. The app uses the bearer token instead of that cookie. |
| Rate limiting | Sign-in failures and uploads are counted in `api_attempts`. |
| Account verification | The live house confirms the email. The preview says that it skips the letter. |
| Block | A block stops new contact. The other person is not notified. |
| Report | A member can report a post, a reply, a story, a conversation, or a message. The reason has to be long enough for a steward to understand. The report is stored with the house’s reports. |
| Draft protection | Drafts stay on the device and do not notify anyone. |
| Notification preferences | Six on-phone switches, plus the house’s existing mute. |
| No secrets in the app | No database password, no API secret, no host credential in the client. |
| Conversation actions | The PHP backend authorizes every one. The app does not treat a visible profile as permission to write. |

Before a conversation is allowed, the server checks who is signed in, who may be contacted, whether a shared context is required, whether either person has blocked the other, and the visibility rules. A visible profile alone is not authorization.

Deleting an account requires the word `DELETE`, the same confirmation as the website. It is immediate. There is no grace period and no export file. The profile and the rows that belong to that member go with the account. A conversation that member opened is removed. A steward’s moderation record is not automatically erased. Mobile tokens are revoked because the account is gone.

Sign-out drops the token on the device and revokes it on the house.

## What stays on the phone

| Kept on the device | What it is |
| --- | --- |
| Access and refresh tokens | Keychain, Keystore, or web session storage |
| Unsent drafts | Private. Cleared on send, on delete, and on sign-out. |
| Saved article addresses | Pointers to articles the house already published |
| Which note rooms are on | The six switches |
| A reading note | On this phone first. With the account when the house can keep it. The screen says which. |
| The last public copy | So the rooms are still readable offline. Private letters are not part of that copy. |

## Screens

| Screen | Role |
| --- | --- |
| Welcome | The invitation, before an account |
| Join, Sign in, Verify email, Forgot password, Reset password | The existing account |
| Onboarding | Seven short steps, once |
| Reading, and each article | The front door |
| Home | The finite life screen |
| Campfire list, a post, a new post | Conversation around the fire |
| Waypoints, a waypoint | Chairs and their discussions |
| Out There list, a story, a new story, edit | Experience, with an optional photo |
| Seeds, a seed | Plant, tend, support |
| Skill swaps, SAME | The house’s other practical rooms |
| Conversations, a letter, a new letter | Correspondence |
| Garden, another garden, Tend | A person, not a profile form |
| Notes | What the house wants this member to see |
| Settings | Who may write, what the garden shows, which notes this phone keeps, blocks |
| Account | Password, and delete with the word DELETE |
| About, Help, Contact, Policies | The house’s public words |
| Steward | A small desk, only for a steward or an admin |

## The doorway the host still needs

The app cannot see the live community until these three pieces are on the PHP site. The steps are in [host/README.md](../host/README.md).

1. Paste `host/sql/update-api.sql` in phpMyAdmin. A second paste is safe. It adds token storage, rate-limit rows, a client key on conversation messages, goal and reflection columns the phone uses on planted seeds, private reading notes, and a table a future alert sender could use.
2. Replace `public_html/app/api.php` and `public_html/app/bootstrap.php` with the copies in `host/app/`. Leave `config.php` alone.
3. Set `EXPO_PUBLIC_API_URL` to `https://gosolo.co.network`.

`push_devices` does not send alerts by itself. There is no Apple or Google push sender in this build.

## API the phone calls

All of these are under `/api/v1`. Writes that change the community require a signed-in member. The house still applies its own rules after that.

| Method and path | What it does |
| --- | --- |
| `GET /` | The shell: public words, and the member’s world when signed in |
| `GET /version` | Confirms this is the PHP house |
| `POST /session` | Sign in |
| `POST /session/refresh` | Rotate the refresh token |
| `POST /session/end` | Sign out |
| `POST /join` | Create the account the website would create |
| `POST /forgot` | Ask the house to send a reset letter |
| `POST /password` | Change the password |
| `POST /account/delete` | Delete the account. The body must contain `DELETE`. |
| `POST /profile` | The garden the member is willing to show |
| `POST /communication` | Who may start a conversation |
| `POST /growing`, `/growing/status`, `/help` | Tend a growing seed and the help lists |
| `POST /seeds/plant`, `/seeds/status`, `/seeds/support` | Plant, update, offer support |
| `POST /waypoints/join`, `/waypoints/leave` | Take or leave a chair |
| `POST /media`, `GET /media/{id}`, `POST /media/remove` | Upload, read, and remove a checked photo |
| `GET /readings/note`, `POST /readings/note` | The private reading note |
| `POST /campfire`, `/stories`, `/stories/update`, `/comments` | Campfire, Out There, replies |
| `POST /skills`, `/same`, `/same/consent` | Skill swaps and SAME |
| `POST /conversations` | Start a letter. Subject required. |
| `POST /conversations/message` | Continue one |
| `POST /conversations/choice` | While Waiting: Accept opens it. Decline and Not at this time both close it, with different sentences. While Open: Keep in touch and Take a little space leave it Open. A reply does not accept a request. |
| `POST /conversations/flag` | Mute, or Close. Mute leaves the conversation Open. Close sets Closed. |
| `POST /reports` | Report |
| `POST /blocks`, `/blocks/remove` | Block and unblock |
| `POST /notices/read` | Mark notes read. A body with an href marks the notes that point at that item. An empty body marks the list. |
| `POST /pins/hide`, `/pins/reveal` | Hide or restore a welcome |
| `POST /steward` | Steward actions, refused for everyone else |
| `POST /sessions/keep` | Keep a chair the house already offered |
| `POST /devices` | Present for a later alert sender. This app does not call it. |

## Walk it before the house is connected

On a computer with a current Node:

```bash
git clone https://github.com/Solist-try/go-solo-mobile-app.git
cd go-solo-mobile-app
git checkout cursor/go-solo-mobile-d8e1
npm install
cp .env.example .env
npm run web
```

Leave both lines in `.env` empty. The page is usually `http://localhost:8081`. The welcome screen says the preview is on this device.

Create an account with any name, any email, and a password of at least 8 characters. Finish the seven arrival steps. The Reading Room opens.

On a phone, `npm start` shows a QR code for Expo Go. `npm run ios` needs a Mac. `npm run android` needs an emulator or a device plugged in. Store binaries are built with EAS from `eas.json`. The `ios/` and `android/` folders are not committed and should not be edited by hand.

```bash
npm test
npm run typecheck
```

## What a member can do without the machinery

A member should be able to do all of this without knowing how the house is built:

Read an article. Join a discussion. Plant a Seed. Receive support. Discover another visible member. Start a conversation if that person allows it. Accept or decline a request. Close a conversation. Receive a note. Mark it read, by opening it or by saying so. Come back later.

On every conversation the screen says Waiting, Open, or Closed.

## The role of the app

The app supports reading, reflection, participation, connection, action, and returning. It does not pressure anyone to be present. Its role is to quietly remind a member that the house is still there.

Every addition should strengthen one of those paths. No feature should exist only to increase engagement.

## Related notes in this repository

- [README.md](../README.md) — how to run the app
- [host/README.md](../host/README.md) — how to put the doorway on the PHP site
- [docs/PRIVACY.md](PRIVACY.md) — the privacy note behind the in-app screen
- [docs/mobile/companion.md](mobile/companion.md) — why Home stays finite
- [docs/mobile-audit.md](mobile-audit.md) — the PHP functions this app is required to reuse
- [docs/mobile/capability-audit.md](mobile/capability-audit.md) — photos, reading notes, and push

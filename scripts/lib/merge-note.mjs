// What the note under the pictures says about the merge button. Only a release, a pull request into production, goes to the website.
export const mergeNote = (base) =>
  base === "production"
    ? "This is a release: **Merge pull request** puts everything in it on the website, a few minutes later. Press it only when every check is green and Kas or Kyle has said yes to it."
    : 'If this is what you wanted and every check is green, press **Merge pull request**: that puts it into the next version of the site. Nothing is live before you tell Claude "Put it on the website".';

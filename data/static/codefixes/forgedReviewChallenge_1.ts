export function updateProductReviews () {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = security.authenticatedUsers.from(req)
    if (typeof req.body.id !== 'string' || !req.body.id.match(/^[a-fA-F0-9]{24}$/)) {
      return res.status(400).json({ error: 'Invalid review id' })
    }
    db.reviewsCollection.updateOne(
      { _id: new ObjectId(req.body.id) },
      { $set: { message: req.body.message, author: user.data.email } }
    ).then(
      (result: { modified: number, original: Array<{ author: any }> }) => {
        res.json(result)
      }, (err: unknown) => {
        res.status(500).json(err)
      })
  }
}